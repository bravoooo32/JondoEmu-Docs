# Invisible or ghost player after map change

Another player cannot see the character, sees it on the old map, or instances bleed together.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Evidence to collect
- Old/new maps and instances, non-secret character IDs, fight/spectator state, profile and movement sequence; at least two clients.
- Record who sees whom before travel, on arrival and after refresh.
## Diagnostic tree — check in this order
1. Check session state and map captured before mutation. MapPresenceService.TravelAsync removes the actor from the previous different instance, then calls AnnounceAsync for the new one. Check recipients, same instance and mover exclusion.
2. If travel is correct but player missing on load, inspect MapInformationService.SendAsync/RefreshActorsAsync and OtherPlayers in MapInformationMessages; compare snapshot and incremental events.
3. If another instance or fighting player appears, inspect GameMapAudience/SessionRegistry rather than broadening broadcasts globally. If server list is correct check client codec.
## Validation and invariants
- Two clients on same map, other map and other instance; verify old removal, new appearance and no duplicates.
- Preserve fighter, spectator and private instance isolation even when a recipient fails.
## Documented precedent
TypedMapSnapshotTests covers different haven-bag owners; MapPresenceServiceTests checks removal then announcement using captured old audience.
## AI retrieval tools
```bash
python impact.py TravelAsync --depth 2
python impact.py AnnounceAsync --depth 2
python impact.py RefreshActorsAsync --depth 2
python impact.py GameMapAudience --depth 2
python impact.py SessionRegistry --depth 2
```
## Candidate tests, not run here
- `MapPresenceServiceTests` — `Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:14`
- `MapPresenceServiceTests` — `Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:145`
- `TypedMapSnapshotTests` — `Jondo.Unity.Tests/World/TypedMapSnapshotTests.cs:14`
```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~MapPresenceServiceTests"
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~TypedMapSnapshotTests"
```
## Related guides
- [Debug movement and interactions](debug-world.md)
- [Debug player-context leakage](debug-session.md)
- [Action unresponsive or works only on one version](diag-protocol.md)

## Pinned sources
- [Jondo.Unity.Server/Network/MapPresenceService.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapPresenceService.cs#L20)
- [Jondo.Unity.Server/Network/MapPresenceService.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapPresenceService.cs#L39)
- [Jondo.Unity.Server/Network/MapPresenceService.cs:45](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapPresenceService.cs#L45)
- [Jondo.Unity.Server/Network/MapInformationService.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L42)
- [Jondo.Unity.Server/Network/MapInformationService.cs:103](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L103)
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:121](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L121)
- [Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:14](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs#L14)
- [Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:145](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs#L145)
- [Jondo.Unity.Tests/World/TypedMapSnapshotTests.cs:14](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/TypedMapSnapshotTests.cs#L14)
