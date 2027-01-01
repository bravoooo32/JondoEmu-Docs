# RecordUnmatchedCompatibilityRequest

Source: [Jondo.Unity.Server/Network/GameNodeProxy.cs:439](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L439) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 439–449.

2 incoming / 2 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [DispatchLegacyAsync(Jondo.Unity.Protocol.Game.GameFrame?, string?)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L178) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L402)
- ← [Jondo.Unity.Server.Network.GameNodeProxy.RecordUnmatchedCompatibilityRequest(Jondo.Unity.Server.Network.GameSession, byte\[\], System.Action&lt;Jondo.Unity.Server.Network.RejectedRequest&gt;?)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L428) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L434)

## Outgoing
- → [Jondo.Unity.Server.Network.RequestDiagnostics.Describe(Jondo.Unity.Server.Network.GameSession, byte\[\], Jondo.Unity.Protocol.Game.GameFrame?, string)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L13) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L444)
- → [Jondo.Unity.Server.Network.RequestDiagnostics.Record(Jondo.Unity.Server.Network.RejectedRequest, byte\[\])](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L32) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L446)

[Route impact index](../diag-protocol.md)
