# Map loading and visibility

From request to map, actors and arrival hooks.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

Static review of the pinned commit, not a runtime trace. References and aliases are checked in source; never mix profiles.

## Execution chain

### 1. Network dispatch
GameNodeProxy forwards to GameEntryService. Fight preparation has priority; a different mapId is stale, an authorized neighbour view, or closes. On the current map it ends neighbour view and requires a standing session and existing character. Backend applies UpdateMapMutationAsync before the service.
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:597](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L597) — `or Game.MapInformationRequest or Game.FightPingsRequest`
- [Jondo.Unity.Server/Network/GameEntryService.cs:149](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryService.cs#L149) — `case MapInformationRequest map:`
- [Jondo.Unity.Server/Network/GameEntryBackend.cs:200](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryBackend.cs#L200) — `public async Task SendMapInformationAsync`
### 2. Map snapshot
MapInformationService pushes session context, closes windows, restores dream, prepares anomaly, sends marks before actors and fight count after. Snapshot collects actors, subarea, obstacles, houses, interactives, states, fights and specific case. LiveSource includes player, same-scope players, companions and visible actors including monsters and NPCs.
- [Jondo.Unity.Server/Network/MapInformationService.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L42) — `internal async Task SendAsync(GameSession session, DbCharacter character)`
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:92](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L92) — `internal MapComplementaryInformationEvent Snapshot`
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:115](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L115) — `public IReadOnlyList<ActorPositionInformation> Actors`
### 3. Client delivery
Normal mode sends the full snapshot. If DrawsNeighbours and more than one actor, sends the owner then asynchronous batches. Each batch rereads Actors and checks generation, map and presence; errors are logged and OwnActorsEnd runs in finally.
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L31) — `internal async Task SendAsync`
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L59) — `private async Task ShowTheRestAsync`
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L70) — `if (!StillSending(session, sending)`
### 4. Arrival hooks
After optional furniture and AreaFightModifierUpdateEvent, quest progress flush, display restoration, then quest arrival; if NPC visibility changed, RefreshActorsAsync resends actors and modifier without replaying hooks. Entry fight starts after map objectives, followed by achievements/conquest and other restoration.
- [Jondo.Unity.Server/Network/MapInformationService.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L63) — `await QuestStateService.FlushProgressAsync(session)`
- [Jondo.Unity.Server/Network/MapInformationService.cs:77](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L77) — `if (await backend.EnterQuestMapAsync`
- [Jondo.Unity.Server/Network/MapInformationService.cs:103](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L103) — `internal async Task RefreshActorsAsync`
- [Jondo.Unity.Server/Network/MapInformationService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L88) — `await backend.StartEntryFightAsync(session)`
## Data and storage
- `session.MapId`, `MapManager.GetMapInfo`, `MapAudienceScope`, `Npcs.Of`
- No direct table writes in this main path; inspect indirect dependencies.
## Messages and profiles
| Message | 3.6.10.10 | 3.8.1.2 | 3.8.2.5 |
| --- | --- | --- | --- |
| `MapInformationRequest` | [jrh](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1471) | [jro](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1520) | [jsq](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1475) |
| `ContextReadyRequest` | [kmv](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L3327) | [kok](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L3376) | [kpx](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L3331) |
| `MapComplementaryInformationEvent` | [jss](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1623) | [jti](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1672) | [jrj](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1627) |
| `GameRolePlayShowActorsEvent` | [jsn](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1603) | [jst](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1652) | [jsh](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1607) |
| `AreaFightModifierUpdateEvent` | [lva](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L5808) | [lwm](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L5731) | [lyh](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L5762) |
## Tests to inspect (not run in V5)
- [Jondo.Unity.Server.Tests/MapInformationServiceTests.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationServiceTests.cs#L19) — `Map_reply_preserves_all_hooks_and_furniture_placement_under_the_owners_existing_turn`
- [Jondo.Unity.Server.Tests/MapInformationServiceTests.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationServiceTests.cs#L43) — `Quest_arrival_that_changes_visible_npcs_replays_actors_once_after_quest_objectives`
- [Jondo.Unity.Server.Tests/MapInformationServiceTests.cs:124](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationServiceTests.cs#L124) — `Shared_service_keeps_two_owners_isolated_across_an_await`
## Regression risks
Do not replay arrival hooks on a refresh; retain marks/owner ordering, instance boundaries and batch cancellation.
## Limits
This covers the current-map response; movement, teleport and combat are not detailed. Indirect actor-source tables are not exhaustive.
## Further reading
- [Monster generation and replenishment](flow-monster-spawn.md)
- [debug-world](debug-world.md)
- [Quest progress and validation](flow-quest-progress.md)
- [diag-npc-visibility](diag-npc-visibility.md)

## Pinned sources
