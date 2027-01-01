# HandleAsync

Source: [Jondo.Unity.Server/Network/GameEntryService.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryService.cs#L59) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 59–165.

14 incoming / 33 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Network.GameNodeProxy.DispatchTypedAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Protocol.Game.GameFrame?, Jondo.Unity.Server.Network.GameEntryService, Jondo.Unity.Server.Handlers.CharacteristicsHandler?)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L565) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L599)
- ← [Jondo.Unity.Server.Tests.GameEntryLifecycleTests.Invalid_phases_and_missing_request_uid_close_before_any_backend_effect()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/GameEntryLifecycleTests.cs#L319) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/GameEntryLifecycleTests.cs#L327) · test-project candidate (not executed)
- ← [Jondo.Unity.Server.Tests.GameEntryLifecycleTests.Harness.Send(Jondo.Unity.Protocol.Game.GameRequest, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/GameEntryLifecycleTests.cs#L379) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/GameEntryLifecycleTests.cs#L379) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.Network.GameEntryService.IsReplay(Jondo.Unity.Protocol.Game.GameRequest)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryService.cs#L201) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryService.cs#L61)
- → [Jondo.Unity.Server.Network.GameEntryDispatch.IsAllowed(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Protocol.Game.GameRequest)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryDispatch.cs#L8) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryService.cs#L67)
- → [Jondo.Unity.Server.Network.SessionContext.Push(Jondo.Unity.Server.Network.GameSession)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameSession.cs#L256) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryService.cs#L69)

[Route impact index](../flow-map-information.md)
