# Missing, invisible or inaccessible NPC

**diag-npc-visibility · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Purpose
An NPC is absent, its dialogue cannot be opened, or visibility differs across characters.

## Collect
- mapId, npcId and contextualId if known; quest/step state, event, client, commit.
- Compare two characters at different progression levels and determine whether the NPC is absent at load or after an objective.

## Diagnostic / execution path
1. Inspect NpcSpawns and authored placement: Npcs.Read then Npcs.Of(mapId). If absent from actual loaded placements, check data and template availability before visibility.
2. If Of lists it but it is hidden, inspect Npcs.VisibleNow and VisibleAsThingsStand: quest criterion, seasonal rules, cleared rooms, dungeon guardian and character context. Npcs.Find refuses invisible actors.
3. If server visibility is correct, inspect Npcs.Of → VisibleNow → MapActorMessages.Npc in MapInformationMessages. If only dialogue is missing, verify NpcDialogues.For and quest state instead of relocating the NPC.

## Source evidence
- [Jondo.Unity.Server/Managers/Npcs.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L71) — VisibleNow
- [Jondo.Unity.Server/Managers/Npcs.cs:75](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L75) — VisibleAsThingsStand
- [Jondo.Unity.Server/Managers/Npcs.cs:222](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L222) — FROM NpcSpawns
- [Jondo.Unity.Server/Managers/Npcs.cs:620](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L620) — Of(
- [Jondo.Unity.Server/Managers/Npcs.cs:638](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L638) — Find(
- [Jondo.Unity.Server/Managers/NpcDialogues.cs:87](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/NpcDialogues.cs#L87) — For(
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:134](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L134) — Npcs.Of

## Data and persistence
`NpcSpawns`, `NpcTemplates`

SQL V217: [NpcSpawns](../../sql-v217/tables/npcspawns.md) · [NpcTemplates](../../sql-v217/tables/npctemplates.md)


## Candidate tests (not executed)
- [Jondo.Unity.Tests/Quests/BrotherhoodQuestNpcVisibilityTests.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/BrotherhoodQuestNpcVisibilityTests.cs#L19) — Feca_appears
- [Jondo.Unity.Tests/World/AbsentNpcPlacementTests.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/AbsentNpcPlacementTests.cs#L20) — A_placement_whose

## Limits / invariants
- Check visibility and interaction for eligible and ineligible characters before/after objective and map reload.
- Do not remove criteria for everyone; correct only the faulty data/rule.
BrotherhoodQuestNpcVisibilityTests checks NPC appearance/disappearance for only the quest owner; AbsentNpcPlacementTests covers a placement referring to a missing world NPC or map.

## V215 graph: calls, callers and impacts
[V215 graph: calls, callers and impacts](../graph/diag-npc-visibility.md) · [JSON](../graph/diag-npc-visibility.json). 7 selected roots, 7/7 evidence positions mapped to a containing declaration. No runtime tests.

[Existing detailed guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/en/diag-npc-visibility.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/en/diag-npc-visibility.md).

## Verification contract
Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
