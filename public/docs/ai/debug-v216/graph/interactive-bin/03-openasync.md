# OpenAsync

Source: [Jondo.Unity.Server/Handlers/BinHandler.cs:35](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/BinHandler.cs#L35) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 35–51.

3 incoming / 11 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Handlers.InteractiveActionHandler.UseAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Protocol.Game.InteractiveUseRequest)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/InteractiveActionHandler.cs#L41) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/InteractiveActionHandler.cs#L453)
- ← [Jondo.Unity.Tests.Economy.StorageTests.A_bin_is_public_and_gives_one_unit_per_minus_one()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/StorageTests.cs#L355) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/StorageTests.cs#L373) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.Network.GameSession.SendAsync(Jondo.Unity.Protocol.Game.GameEvent)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameSession.cs#L152) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/BinHandler.cs#L37)
- → [Jondo.Unity.Server.Network.InteractiveUseMessages.Started(Jondo.Unity.Server.Network.GameSession, int, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/InteractiveUseMessages.cs#L8) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/BinHandler.cs#L37)
- → [Jondo.Unity.Server.Handlers.StorageHandler.Window.Window()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/StorageHandler.cs#L48) · construct, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/BinHandler.cs#L40)

[Route impact index](../interactive-bin.md)
