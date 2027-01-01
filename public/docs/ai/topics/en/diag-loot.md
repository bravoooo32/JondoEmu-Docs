# Missing loot, unexpected rate or wrong recipient

An item does not drop, the rate seems wrong, or allocation is incorrect.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Evidence to collect
- Monster ID and grade, itemId, quest/conditions, real prospecting, fight mode, characters and server settings; expected and observed result.
- Distinguish bestiary preview, result screen, inventory and allocation to another character.
## Diagnostic tree — check in this order
1. If only preview is wrong compare GroupPreview.ChanceOf with grade data. If actual roll is wrong check DatabaseManager.DropPercentForGrade and the separate globalDrops list (shared rate), conditions and NoProspecting in RollLoot.
2. Trace PlanRewards → RollLoot; check recipient SessionContext, ProspectingOf and DropMultiplier. A nonzero probability does not guarantee a drop on one trial.
3. If the roll contains the item but inventory/screen does not, inspect the reward plan and routing in FightRewards then settlement in EndFightAsync. Do not fix rolling if the first mismatch happens later.
## Validation and invariants
- Reproduce with controlled grade data, known prospecting and true/false criterion; prefer deterministic tests over random trials.
- Two winners: ensure bonus and quest-bound items go to correct character and settlement is not duplicated.
## Documented precedent
MonsterDropGradeTests checks sixth-grade data; ProspectingLootTests checks prospecting belongs to the player rolling loot.
## AI retrieval tools
```bash
python impact.py RollLoot --depth 2
python impact.py PlanRewards --depth 2
python impact.py DropPercentForGrade --depth 2
python impact.py ChanceOf --depth 2
python impact.py RouteSharedLoot --depth 2
```
## Candidate tests, not run here
- `MonsterDropGradeTests` — `Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs:42`
- `ProspectingLootTests` — `Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:34`
```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~MonsterDropGradeTests|FullyQualifiedName~ProspectingLootTests"
```
## Related guides
- [Change drops and prospecting](change-loot.md)
- [Debug player-context leakage](debug-session.md)
- [Fight stuck at the end or missing result screen](diag-fight-end.md)

## Pinned sources
- [Jondo.Unity.Server/Handlers/FightRewards.cs:91](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L91)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:112](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L112)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:141](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L141)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:206](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L206)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:296](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L296)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15874](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15874)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5346](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5346)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5357](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5357)
- [Jondo.Unity.Server/Managers/GroupPreview.cs:51](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GroupPreview.cs#L51)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14760](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14760)
- [Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs#L42)
- [Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ProspectingLootTests.cs#L34)
