# Map loading and visibility

**flow-map-information · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Purpose
From request to map, actors and arrival hooks.

## Diagnostic / execution path
1. GameNodeProxy forwards to GameEntryService. Fight preparation has priority; a different mapId is stale, an authorized neighbour view, or closes. On the current map it ends neighbour view and requires a standing session and existing character. Backend applies UpdateMapMutationAsync before the service.
   [GameNodeProxy.cs:597](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L597) · [GameEntryService.cs:149](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryService.cs#L149) · [GameEntryBackend.cs:200](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryBackend.cs#L200)
2. MapInformationService pushes session context, closes windows, restores dream, prepares anomaly, sends marks before actors and fight count after. Snapshot collects actors, subarea, obstacles, houses, interactives, states, fights and specific case. LiveSource includes player, same-scope players, companions and visible actors including monsters and NPCs.
   [MapInformationService.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L42) · [MapInformationMessages.cs:92](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L92) · [MapInformationMessages.cs:115](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L115)
3. Normal mode sends the full snapshot. If DrawsNeighbours and more than one actor, sends the owner then asynchronous batches. Each batch rereads Actors and checks generation, map and presence; errors are logged and OwnActorsEnd runs in finally.
   [MapInformationMessages.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L31) · [MapInformationMessages.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L59) · [MapInformationMessages.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L70)
4. After optional furniture and AreaFightModifierUpdateEvent, quest progress flush, display restoration, then quest arrival; if NPC visibility changed, RefreshActorsAsync resends actors and modifier without replaying hooks. Entry fight starts after map objectives, followed by achievements/conquest and other restoration.
   [MapInformationService.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L63) · [MapInformationService.cs:77](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L77) · [MapInformationService.cs:103](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L103) · [MapInformationService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L88)

## Data and persistence
`session.MapId`, `MapManager.GetMapInfo`, `MapAudienceScope`, `Npcs.Of`, `MapInformationRequest`, `ContextReadyRequest`, `MapComplementaryInformationEvent`, `GameRolePlayShowActorsEvent`, `AreaFightModifierUpdateEvent`

## Candidate tests (not executed)
- [Jondo.Unity.Server.Tests/MapInformationServiceTests.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationServiceTests.cs#L19) — Map_reply_preserves_all_hooks_and_furniture_placement_under_the_owners_existing_turn
- [Jondo.Unity.Server.Tests/MapInformationServiceTests.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationServiceTests.cs#L43) — Quest_arrival_that_changes_visible_npcs_replays_actors_once_after_quest_objectives
- [Jondo.Unity.Server.Tests/MapInformationServiceTests.cs:124](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationServiceTests.cs#L124) — Shared_service_keeps_two_owners_isolated_across_an_await

## Limits / invariants
Do not replay arrival hooks on a refresh; retain marks/owner ordering, instance boundaries and batch cancellation.
This covers the current-map response; movement, teleport and combat are not detailed. Indirect actor-source tables are not exhaustive.

## V215 graph: calls, callers and impacts
[V215 graph: calls, callers and impacts](../graph/flow-map-information.md) · [JSON](../graph/flow-map-information.json). 9 selected roots, 13/13 evidence positions mapped to a containing declaration. No runtime tests.

[Existing detailed guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/en/flow-map-information.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/en/flow-map-information.md).

## Verification contract
Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
