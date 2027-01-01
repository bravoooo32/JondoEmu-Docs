# Invisible or ghost player after map change

**diag-player-presence · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Purpose
Another player cannot see the character, sees it on the old map, or instances bleed together.

## Collect
- Old/new maps and instances, non-secret character IDs, fight/spectator state, profile and movement sequence; at least two clients.
- Record who sees whom before travel, on arrival and after refresh.

## Diagnostic / execution path
1. Check session state and map captured before mutation. MapPresenceService.TravelAsync removes the actor from the previous different instance, then calls AnnounceAsync for the new one. Check recipients, same instance and mover exclusion.
2. If travel is correct but player missing on load, inspect MapInformationService.SendAsync/RefreshActorsAsync and OtherPlayers in MapInformationMessages; compare snapshot and incremental events.
3. If another instance or fighting player appears, inspect GameMapAudience/SessionRegistry rather than broadening broadcasts globally. If server list is correct check client codec.

## Source evidence
- [Jondo.Unity.Server/Network/MapPresenceService.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapPresenceService.cs#L20) — AnnounceAsync
- [Jondo.Unity.Server/Network/MapPresenceService.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapPresenceService.cs#L39) — TravelAsync
- [Jondo.Unity.Server/Network/MapPresenceService.cs:45](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapPresenceService.cs#L45) — RemoveAsync
- [Jondo.Unity.Server/Network/MapInformationService.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L42) — SendAsync
- [Jondo.Unity.Server/Network/MapInformationService.cs:103](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L103) — RefreshActorsAsync
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:121](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L121) — OtherPlayers

## Data and persistence
—

SQL V217: [Characters](../../sql-v217/tables/characters.md)


## Candidate tests (not executed)
- [Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:14](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs#L14) — Travel_notifies
- [Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:145](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs#L145) — Map_snapshot_excludes
- [Jondo.Unity.Tests/World/TypedMapSnapshotTests.cs:14](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/TypedMapSnapshotTests.cs#L14) — Changing_bag_owner

## Limits / invariants
- Two clients on same map, other map and other instance; verify old removal, new appearance and no duplicates.
- Preserve fighter, spectator and private instance isolation even when a recipient fails.
TypedMapSnapshotTests covers different haven-bag owners; MapPresenceServiceTests checks removal then announcement using captured old audience.

## V215 graph: calls, callers and impacts
[V215 graph: calls, callers and impacts](../graph/diag-player-presence.md) · [JSON](../graph/diag-player-presence.json). 5 selected roots, 6/6 evidence positions mapped to a containing declaration. No runtime tests.

[Existing detailed guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/en/diag-player-presence.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/en/diag-player-presence.md).

## Verification contract
Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
