# Stuck quest or objective not credited

An objective stays active after an action, fight or dialogue; the journal fails to update.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Evidence to collect
- questId, stepId, objectiveId, exact action, character and state before/after, NPC or monster, client and commit.
- Compare server state and journal after map return and reconnection.
## Diagnostic tree — check in this order
1. For a client request trace PlayerActionDispatch to QuestHandler.ObjectiveAsync: QuestClaims.ClientMayClaim rejects objectives the server must establish itself. Do not bypass this guard.
2. Check Quests bindings/catalogue for actual objective type (dialogue, fight, inventory, etc.) and its server-side producer; read Quests.TickAsync and content rules. Distinguish missing trigger from rejected action.
3. If server progress is correct but UI is stale, inspect QuestStateService.SendProgressAsync, PushAfterStepAsync and FlushProgressAsync. Returning from a fight can defer events and dialogue; do not force duplicate sends.
## Validation and invariants
- Reproduce from a valid initial objective state, with wrong then right action; verify one credit and state after reconnection.
- Test journal separately and objective progress during combat or on map return.
## Documented precedent
QuestStateFlowTests.Woodcutter_victory_credits_the_objective_without_redrawing_quest_ui_in_combat illustrates progress versus display.
## AI retrieval tools
```bash
python impact.py ObjectiveAsync --depth 2
python impact.py QuestClaims --depth 2
python impact.py TickAsync --depth 2
python impact.py SendProgressAsync --depth 2
python impact.py FlushProgressAsync --depth 2
```
## Candidate tests, not run here
- `QuestStateFlowTests` — `Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs:181`
- `QuestStateTests` — `Jondo.Unity.Server.Tests/QuestStateTests.cs:33`
```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~QuestStateFlowTests"
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~QuestStateTests"
```
## Related guides
- [Change or fix a quest](change-quest.md)
- [Missing, invisible or inaccessible NPC](diag-npc-visibility.md)
- [Debug player-context leakage](debug-session.md)

## Pinned sources
- [Jondo.Unity.Server/Network/PlayerActionDispatch.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L55)
- [Jondo.Unity.Server/Managers/Quests.cs:3370](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3370)
- [Jondo.Unity.Server/Handlers/QuestHandler.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L31)
- [Jondo.Unity.Server/Handlers/QuestHandler.cs:37](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L37)
- [Jondo.Unity.Server/Network/QuestStateService.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L38)
- [Jondo.Unity.Server/Network/QuestStateService.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L70)
- [Jondo.Unity.Server/Network/QuestStateService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L88)
- [Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs:181](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs#L181)
- [Jondo.Unity.Server.Tests/QuestStateTests.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/QuestStateTests.cs#L33)
