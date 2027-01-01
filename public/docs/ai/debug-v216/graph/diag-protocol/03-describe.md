# Describe

Source: [Jondo.Unity.Server/Network/RequestDiagnostics.cs:13](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L13) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 13–30.

2 incoming / 4 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Network.GameNodeProxy.RecordUnmatchedCompatibilityRequest(Jondo.Unity.Server.Network.GameSession, byte\[\], Jondo.Unity.Protocol.Game.GameFrame?, string?, System.Action&lt;Jondo.Unity.Server.Network.RejectedRequest&gt;?)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L439) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L444)
- ← [Jondo.Unity.Server.Network.GameNodeProxy.DispatchPacketAsync(Jondo.Unity.Server.Network.GameSession, byte\[\], Jondo.Unity.Server.Network.GameEntryService, System.Func&lt;Jondo.Unity.Protocol.Game.GameFrame?, string?, System.Threading.Tasks.Task&gt;, System.Action&lt;Jondo.Unity.Server.Network.RejectedRequest&gt;?)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L455) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L472)

## Outgoing
- → [Jondo.Unity.Server.Network.RejectedRequest.RejectedRequest(string, string, int?, string?, string, System.Guid, long, long, long, string)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L7) · construct, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L26)
- → [Jondo.Unity.Protocol.Wire.Envelope.Read(byte\[\]?)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol/Wire/Envelope.cs#L89) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L15)
- → [Jondo.Unity.Protocol.Wire.WireMessage.Read(byte\[\]?)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol/Wire/WireMessage.cs#L77) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L21)

[Route impact index](../diag-protocol.md)
