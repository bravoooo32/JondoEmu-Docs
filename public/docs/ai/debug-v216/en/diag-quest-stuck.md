# Stuck quest or objective not credited

**diag-quest-stuck · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Purpose
An objective stays active after an action, fight or dialogue; the journal fails to update.

## Collect
- questId, stepId, objectiveId, exact action, character and state before/after, NPC or monster, client and commit.
- Compare server state and journal after map return and reconnection.

## Diagnostic / execution path
1. For a client request trace PlayerActionDispatch to QuestHandler.ObjectiveAsync: QuestClaims.ClientMayClaim rejects objectives the server must establish itself. Do not bypass this guard.
2. Check Quests bindings/catalogue for actual objective type (dialogue, fight, inventory, etc.) and its server-side producer; read Quests.TickAsync and content rules. Distinguish missing trigger from rejected action.
3. If server progress is correct but UI is stale, inspect QuestStateService.SendProgressAsync, PushAfterStepAsync and FlushProgressAsync. Returning from a fight can defer events and dialogue; do not force duplicate sends.

## Source evidence
- [Jondo.Unity.Server/Network/PlayerActionDispatch.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L55) — QuestObjectiveValidationRequest
- [Jondo.Unity.Server/Managers/Quests.cs:3370](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3370) — TickAsync
- [Jondo.Unity.Server/Handlers/QuestHandler.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L31) — ObjectiveAsync
- [Jondo.Unity.Server/Handlers/QuestHandler.cs:37](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L37) — ClientMayClaim
- [Jondo.Unity.Server/Network/QuestStateService.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L38) — SendProgressAsync
- [Jondo.Unity.Server/Network/QuestStateService.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L70) — PushAfterStepAsync
- [Jondo.Unity.Server/Network/QuestStateService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L88) — FlushProgressAsync

## Data and persistence
—

SQL V217: [CharacterQuests](../../sql-v217/tables/characterquests.md)


## Candidate tests (not executed)
- [Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs:181](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs#L181) — Woodcutter_victory
- [Jondo.Unity.Server.Tests/QuestStateTests.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/QuestStateTests.cs#L33) — Journal_precedes

## Limits / invariants
- Reproduce from a valid initial objective state, with wrong then right action; verify one credit and state after reconnection.
- Test journal separately and objective progress during combat or on map return.
QuestStateFlowTests.Woodcutter_victory_credits_the_objective_without_redrawing_quest_ui_in_combat illustrates progress versus display.

## V215 graph: calls, callers and impacts
[V215 graph: calls, callers and impacts](../graph/diag-quest-stuck.md) · [JSON](../graph/diag-quest-stuck.json). 6 selected roots, 7/7 evidence positions mapped to a containing declaration. No runtime tests.

[Existing detailed guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/en/diag-quest-stuck.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/en/diag-quest-stuck.md).

## Verification contract
Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
