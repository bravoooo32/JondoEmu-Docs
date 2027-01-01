# SendMapInformationAsync

Source: [Jondo.Unity.Server/Network/GameEntryBackend.cs:200](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryBackend.cs#L200) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 200–208.

0 incoming / 4 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
No retained sample.

## Outgoing
- → [Jondo.Unity.Server.Network.MapInformationService.SendAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.DbCharacter)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L42) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryBackend.cs#L203)
- → [Jondo.Unity.Server.Handlers.MutationHandler.UpdateMapMutationAsync(Jondo.Unity.Server.Network.GameSession)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/MutationHandler.cs#L25) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryBackend.cs#L202)
- → [Jondo.Unity.Server.Handlers.GroundItemHandler.ShowAsync(Jondo.Unity.Server.Network.GameSession)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GroundItemHandler.cs#L48) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryBackend.cs#L205)

[Route impact index](../flow-map-information.md)
