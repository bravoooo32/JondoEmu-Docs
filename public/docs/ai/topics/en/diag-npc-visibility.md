# Missing, invisible or inaccessible NPC

An NPC is absent, its dialogue cannot be opened, or visibility differs across characters.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Evidence to collect
- mapId, npcId and contextualId if known; quest/step state, event, client, commit.
- Compare two characters at different progression levels and determine whether the NPC is absent at load or after an objective.
## Diagnostic tree — check in this order
1. Inspect NpcSpawns and authored placement: Npcs.Read then Npcs.Of(mapId). If absent from actual loaded placements, check data and template availability before visibility.
2. If Of lists it but it is hidden, inspect Npcs.VisibleNow and VisibleAsThingsStand: quest criterion, seasonal rules, cleared rooms, dungeon guardian and character context. Npcs.Find refuses invisible actors.
3. If server visibility is correct, inspect Npcs.Of → VisibleNow → MapActorMessages.Npc in MapInformationMessages. If only dialogue is missing, verify NpcDialogues.For and quest state instead of relocating the NPC.
## Validation and invariants
- Check visibility and interaction for eligible and ineligible characters before/after objective and map reload.
- Do not remove criteria for everyone; correct only the faulty data/rule.
## Documented precedent
BrotherhoodQuestNpcVisibilityTests checks NPC appearance/disappearance for only the quest owner; AbsentNpcPlacementTests covers a placement referring to a missing world NPC or map.
## AI retrieval tools
```bash
python impact.py VisibleNow --depth 2
python impact.py VisibleAsThingsStand --depth 2
python impact.py NpcDialogues --depth 2
python impact.py MapInformationMessages --depth 2
python impact.py NpcSpawns --kind table
python impact.py NpcTemplates --kind table
```
## Candidate tests, not run here
- `BrotherhoodQuestNpcVisibilityTests` — `Jondo.Unity.Tests/Quests/BrotherhoodQuestNpcVisibilityTests.cs:19`
- `AbsentNpcPlacementTests` — `Jondo.Unity.Tests/World/AbsentNpcPlacementTests.cs:20`
```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~AbsentNpcPlacementTests|FullyQualifiedName~BrotherhoodQuestNpcVisibilityTests"
```
## Related guides
- [Change or fix a quest](change-quest.md)
- [World, maps and interactions](monde.md)
- [Debug player-context leakage](debug-session.md)

## Pinned sources
- [Jondo.Unity.Server/Managers/Npcs.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L71)
- [Jondo.Unity.Server/Managers/Npcs.cs:75](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L75)
- [Jondo.Unity.Server/Managers/Npcs.cs:222](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L222)
- [Jondo.Unity.Server/Managers/Npcs.cs:620](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L620)
- [Jondo.Unity.Server/Managers/Npcs.cs:638](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L638)
- [Jondo.Unity.Server/Managers/NpcDialogues.cs:87](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/NpcDialogues.cs#L87)
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:134](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L134)
- [Jondo.Unity.Tests/Quests/BrotherhoodQuestNpcVisibilityTests.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/BrotherhoodQuestNpcVisibilityTests.cs#L19)
- [Jondo.Unity.Tests/World/AbsentNpcPlacementTests.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/AbsentNpcPlacementTests.cs#L20)
