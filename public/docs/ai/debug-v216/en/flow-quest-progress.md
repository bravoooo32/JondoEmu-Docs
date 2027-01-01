# Quest progress and validation

**flow-quest-progress · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Purpose
From claim or server event to persisted step and journal.

## Diagnostic / execution path
1. A client claim passes PlayerActionDispatch and ObjectiveAsync: positive IDs; QuestClaims.ClientMayClaim requires a known objective not watched by the server. Server events (fight, gather, arrival, dialogue) have own producers, e.g. OnGatheredAsync. Do not make victory a simple client claim.
   [PlayerActionDispatch.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L55) · [QuestHandler.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L31) · [QuestClaims.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Quests/QuestClaims.cs#L31) · [Quests.cs:2303](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L2303)
2. TickAsync pushes session, requires Log, tracks NPC changes and calls QuestLog.Tick. QuestLog rejects absent/finished quest, unknown step, nonincluded or done objective; partial count if amount and Needed > 1, otherwise adds objective to Done. move.Nothing skips AfterMoveAsync.
   [Quests.cs:3370](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3370) · [QuestProgress.cs:450](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Quests/QuestProgress.cs#L450) · [QuestProgress.cs:466](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Quests/QuestProgress.cs#L466)
3. AfterMoveAsync saves before notifying: Save serializes QuestLog.Pack(run), StepId, Finished and timestamp. SaveQuestProgress writes CharacterQuests. Distinguishes objective, step and quest completion; pays step, refreshes marks/journal, unfollows and invokes achievements/alignment. TickAsync also applies order/beat item rules.
   [Quests.cs:3419](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3419) · [Quests.cs:3686](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3686) · [DatabaseManager.cs:5580](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5580) · [DatabaseManager.cs:5589](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5589)
4. QuestStateService sends progress immediately or queues during fight return; a live combat tutorial action can be immediate. PushAfterStepAsync defers off-map dialogue; return flush sends events then dialogues, checking CharacterId. Reconnect rereads persisted journal.
   [QuestStateService.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L38) · [QuestStateService.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L70) · [QuestStateService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L88) · [MapInformationService.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L63)

## Data and persistence
`CharacterQuests`, `QuestBook`, `QuestBindings`, `QuestLog`, `content/quests/`, `QuestObjectiveValidationRequest`, `QuestObjectiveValidatedEvent`, `QuestStepValidatedEvent`, `QuestValidatedEvent`, `QuestsEvent`, `NpcsMapQuestStatusUpdateEvent`

SQL V217: [CharacterQuests](../../sql-v217/tables/characterquests.md)


## Candidate tests (not executed)
- [Jondo.Unity.Tests/Quests/QuestClaimsTests.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestClaimsTests.cs#L33) — An_objective_the_server_works_out_is_not_taken_on_the_clients_word
- [Jondo.Unity.Tests/Quests/QuestClaimsTests.cs:69](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestClaimsTests.cs#L69) — An_objective_the_catalogue_does_not_know_is_not_claimed
- [Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs:181](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs#L181) — Woodcutter_victory_credits_the_objective_without_redrawing_quest_ui_in_combat

## Limits / invariants
Do not bypass claim guard; inspect objective, step, producer, reward and re-emission after return. Test duplicate and reconnect; do not advance quest before criterion-bound roll.
This does not enumerate every binding type or reward; inspect specialized content hooks.

## V215 graph: calls, callers and impacts
[V215 graph: calls, callers and impacts](../graph/flow-quest-progress.md) · [JSON](../graph/flow-quest-progress.json). 13 selected roots, 15/15 evidence positions mapped to a containing declaration. No runtime tests.

[Existing detailed guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/en/flow-quest-progress.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/en/flow-quest-progress.md).

## Verification contract
Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
