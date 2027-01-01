# Missing loot, unexpected rate or wrong recipient

**diag-loot · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Purpose
An item does not drop, the rate seems wrong, or allocation is incorrect.

## Collect
- Monster ID and grade, itemId, quest/conditions, real prospecting, fight mode, characters and server settings; expected and observed result.
- Distinguish bestiary preview, result screen, inventory and allocation to another character.

## Diagnostic / execution path
1. If only preview is wrong compare GroupPreview.ChanceOf with grade data. If actual roll is wrong check DatabaseManager.DropPercentForGrade and the separate globalDrops list (shared rate), conditions and NoProspecting in RollLoot.
2. Trace PlanRewards → RollLoot; check recipient SessionContext, ProspectingOf and DropMultiplier. A nonzero probability does not guarantee a drop on one trial.
3. If the roll contains the item but inventory/screen does not, inspect the reward plan and routing in FightRewards then settlement in EndFightAsync. Do not fix rolling if the first mismatch happens later.

## Source evidence
- [Jondo.Unity.Server/Handlers/FightRewards.cs:91](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L91) — ProspectingOf
- [Jondo.Unity.Server/Handlers/FightRewards.cs:112](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L112) — DropMultiplier
- [Jondo.Unity.Server/Handlers/FightRewards.cs:141](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L141) — PlanRewards
- [Jondo.Unity.Server/Handlers/FightRewards.cs:206](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L206) — RollLoot
- [Jondo.Unity.Server/Handlers/FightRewards.cs:296](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L296) — RouteSharedLoot
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15874](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15874) — RollLoot
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5346](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5346) — DropPercentForGrade
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5357](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5357) — globalDrops
- [Jondo.Unity.Server/Managers/GroupPreview.cs:51](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GroupPreview.cs#L51) — ChanceOf
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14760](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14760) — EndFightAsync

## Data and persistence
—

SQL V217: [CharacterItems](../../sql-v217/tables/characteritems.md) · [ItemTemplates](../../sql-v217/tables/itemtemplates.md)


## Candidate tests (not executed)
- [Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs#L42) — The_array_gives
- [Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ProspectingLootTests.cs#L34) — Prospecting_belongs

## Limits / invariants
- Reproduce with controlled grade data, known prospecting and true/false criterion; prefer deterministic tests over random trials.
- Two winners: ensure bonus and quest-bound items go to correct character and settlement is not duplicated.
MonsterDropGradeTests checks sixth-grade data; ProspectingLootTests checks prospecting belongs to the player rolling loot.

## V215 graph: calls, callers and impacts
[V215 graph: calls, callers and impacts](../graph/diag-loot.md) · [JSON](../graph/diag-loot.json). 8 selected roots, 9/10 evidence positions mapped to a containing declaration. No runtime tests.

[Existing detailed guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/en/diag-loot.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/en/diag-loot.md).

## Verification contract
Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
