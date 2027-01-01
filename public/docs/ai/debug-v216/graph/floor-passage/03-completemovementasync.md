# CompleteMovementAsync

Source: [Jondo.Unity.Server/Handlers/WorldMoveHandler.cs:256](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/WorldMoveHandler.cs#L256) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 256–326.

1 incoming / 19 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Handlers.WorldMoveHandler.AllowMapExitAsync(Jondo.Unity.Server.Network.GameSession, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/WorldMoveHandler.cs#L237) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/WorldMoveHandler.cs#L243)

## Outgoing
- → [Jondo.Unity.Server.Managers.TeleportManager.TryGetCellTrigger(long, int, out Jondo.Unity.Server.Managers.InteractiveTeleport)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TeleportManager.cs#L190) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/WorldMoveHandler.cs#L294)
- → [Jondo.Unity.Server.Handlers.WorldMoveHandler.TryTakeCompletedMovement(Jondo.Unity.Server.SessionState, out long, out int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/WorldMoveHandler.cs#L332) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/WorldMoveHandler.cs#L261)
- → [Jondo.Unity.Server.Managers.FollowerWalks.PlayerIsAt(long, long, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/FollowerWalks.cs#L99) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/WorldMoveHandler.cs#L262)

[Route impact index](../floor-passage.md)
