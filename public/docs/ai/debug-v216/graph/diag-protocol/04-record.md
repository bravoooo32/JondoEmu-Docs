# Record

Source: [Jondo.Unity.Server/Network/RequestDiagnostics.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L32) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 32–39.

2 incoming / 3 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Network.GameNodeProxy.RecordUnmatchedCompatibilityRequest(Jondo.Unity.Server.Network.GameSession, byte\[\], Jondo.Unity.Protocol.Game.GameFrame?, string?, System.Action&lt;Jondo.Unity.Server.Network.RejectedRequest&gt;?)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L439) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L446)
- ← [Jondo.Unity.Server.Network.GameNodeProxy.DispatchPacketAsync(Jondo.Unity.Server.Network.GameSession, byte\[\], Jondo.Unity.Server.Network.GameEntryService, System.Func&lt;Jondo.Unity.Protocol.Game.GameFrame?, string?, System.Threading.Tasks.Task&gt;, System.Action&lt;Jondo.Unity.Server.Network.RejectedRequest&gt;?)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L455) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L476)

## Outgoing
- → [Jondo.Unity.Server.Network.UnknownPackets.RecordFrame(byte\[\], Jondo.Unity.Server.Network.UnknownPackets.Kind)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/UnknownPackets.cs#L188) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L34)
- → [Jondo.Unity.Server.ActivityJournal.Write(string, long, long, object?)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Diagnostics/ActivityJournal.cs#L34) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L36)
- → [Jondo.Unity.Server.Program.LogDebug(string)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Program.cs#L504) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L37)

[Route impact index](../diag-protocol.md)
