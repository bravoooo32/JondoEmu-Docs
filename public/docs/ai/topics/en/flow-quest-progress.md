# Quest progress and validation

From claim or server event to persisted step and journal.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

Static review of the pinned commit, not a runtime trace. References and aliases are checked in source; never mix profiles.

## Execution chain

### 1. Entry point
A client claim passes PlayerActionDispatch and ObjectiveAsync: positive IDs; QuestClaims.ClientMayClaim requires a known objective not watched by the server. Server events (fight, gather, arrival, dialogue) have own producers, e.g. OnGatheredAsync. Do not make victory a simple client claim.
- [Jondo.Unity.Server/Network/PlayerActionDispatch.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L55) — `case QuestObjectiveValidationRequest claim:`
- [Jondo.Unity.Server/Handlers/QuestHandler.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L31) — `public static async Task ObjectiveAsync`
- [Jondo.Unity.World/Quests/QuestClaims.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Quests/QuestClaims.cs#L31) — `public static bool ClientMayClaim`
- [Jondo.Unity.Server/Managers/Quests.cs:2303](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L2303) — `public static async Task OnGatheredAsync`
### 2. Internal progress
TickAsync pushes session, requires Log, tracks NPC changes and calls QuestLog.Tick. QuestLog rejects absent/finished quest, unknown step, nonincluded or done objective; partial count if amount and Needed > 1, otherwise adds objective to Done. move.Nothing skips AfterMoveAsync.
- [Jondo.Unity.Server/Managers/Quests.cs:3370](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3370) — `public static async Task TickAsync`
- [Jondo.Unity.World/Quests/QuestProgress.cs:450](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Quests/QuestProgress.cs#L450) — `public QuestMove Tick(int questId`
- [Jondo.Unity.World/Quests/QuestProgress.cs:466](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Quests/QuestProgress.cs#L466) — `if (wanted == null || !run.IncludesObjective`
### 3. Save and rewards
AfterMoveAsync saves before notifying: Save serializes QuestLog.Pack(run), StepId, Finished and timestamp. SaveQuestProgress writes CharacterQuests. Distinguishes objective, step and quest completion; pays step, refreshes marks/journal, unfollows and invokes achievements/alignment. TickAsync also applies order/beat item rules.
- [Jondo.Unity.Server/Managers/Quests.cs:3419](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3419) — `private static async Task AfterMoveAsync`
- [Jondo.Unity.Server/Managers/Quests.cs:3686](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3686) — `private static void Save(int questId, QuestRun run)`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5580](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5580) — `public static void SaveQuestProgress`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5589](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5589) — `INSERT INTO CharacterQuests (CharacterId, QuestId, StepId, Objectives, Completed, CompletedAt)`
### 4. Notifications
QuestStateService sends progress immediately or queues during fight return; a live combat tutorial action can be immediate. PushAfterStepAsync defers off-map dialogue; return flush sends events then dialogues, checking CharacterId. Reconnect rereads persisted journal.
- [Jondo.Unity.Server/Network/QuestStateService.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L38) — `internal static Task SendProgressAsync`
- [Jondo.Unity.Server/Network/QuestStateService.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L70) — `internal static Task PushAfterStepAsync`
- [Jondo.Unity.Server/Network/QuestStateService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L88) — `internal static async Task FlushProgressAsync`
- [Jondo.Unity.Server/Network/MapInformationService.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L63) — `await QuestStateService.FlushProgressAsync(session)`
## Data and storage
- `QuestBook`, `QuestBindings`, `QuestLog`, `content/quests/`
- `CharacterQuests`
## Messages and profiles
| Message | 3.6.10.10 | 3.8.1.2 | 3.8.2.5 |
| --- | --- | --- | --- |
| `QuestObjectiveValidationRequest` | [idw](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L215) | [ieo](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L313) | [ied](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L266) |
| `QuestObjectiveValidatedEvent` | [ieb](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L10692) | [ifb](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L10335) | [ieb](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L10471) |
| `QuestStepValidatedEvent` | [idz](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L8754) | [iff](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L8422) | [iex](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L8560) |
| `QuestValidatedEvent` | [ied](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L8766) | [ifi](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L8434) | [idq](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L8572) |
| `QuestsEvent` | [idr](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L6680) | [ifs](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L6407) | [idx](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L6545) |
| `NpcsMapQuestStatusUpdateEvent` | [iom](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L6854) | [ipb](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L6581) | [ipm](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L6719) |
## Tests to inspect (not run in V5)
- [Jondo.Unity.Tests/Quests/QuestClaimsTests.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestClaimsTests.cs#L33) — `An_objective_the_server_works_out_is_not_taken_on_the_clients_word`
- [Jondo.Unity.Tests/Quests/QuestClaimsTests.cs:69](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestClaimsTests.cs#L69) — `An_objective_the_catalogue_does_not_know_is_not_claimed`
- [Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs:181](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs#L181) — `Woodcutter_victory_credits_the_objective_without_redrawing_quest_ui_in_combat`
## Regression risks
Do not bypass claim guard; inspect objective, step, producer, reward and re-emission after return. Test duplicate and reconnect; do not advance quest before criterion-bound roll.
## Limits
This does not enumerate every binding type or reward; inspect specialized content hooks.
## Further reading
- [diag-quest-stuck](diag-quest-stuck.md)
- [change-quest](change-quest.md)
- [Combat loot and rewards](flow-fight-rewards.md)
- [Map loading and visibility](flow-map-information.md)

## Pinned sources
