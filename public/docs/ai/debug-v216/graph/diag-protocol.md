# V216 static impact — diag-protocol

Source commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Profile default / Debug / Linux. Choose only the method you need; each separate card has up to 3 incoming and 3 outgoing distinct peers. Declarations mapped by path + containing span. Not a runtime trace. `assembly-joined` = unique assembly + documentation-ID match. Missing edge ≠ no dependency.

- [Jondo.Unity.Protocol.Game.Wire.GameCodec.JondoVersion](diag-protocol/01-jondoversion.md) — GameCodec.cs:19; 0 in / 0 out
- [Jondo.Unity.Server.Network.GameNodeProxy.RecordUnmatchedCompatibilityRequest(Jondo.Unity.Server.Network.GameSession, byte\[\], Jondo.Unity.Protocol.Game.GameFrame?, string?, System.Action&lt;Jondo.Unity.Server.Network.RejectedRequest&gt;?)](diag-protocol/02-recordunmatchedcompatibilityrequest.md) — GameNodeProxy.cs:439; 2 in / 2 out
- [Jondo.Unity.Server.Network.RequestDiagnostics.Describe(Jondo.Unity.Server.Network.GameSession, byte\[\], Jondo.Unity.Protocol.Game.GameFrame?, string)](diag-protocol/03-describe.md) — RequestDiagnostics.cs:13; 2 in / 4 out
- [Jondo.Unity.Server.Network.RequestDiagnostics.Record(Jondo.Unity.Server.Network.RejectedRequest, byte\[\])](diag-protocol/04-record.md) — RequestDiagnostics.cs:32; 2 in / 3 out
- [Jondo.Unity.Server.Handlers.FightHandler.HandleLiveRequestAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Protocol.Game.GameRequest, int)](diag-protocol/05-handleliverequestasync.md) — FightHandler.cs:2159; 6 in / 4 out
