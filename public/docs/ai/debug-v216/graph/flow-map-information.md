# V216 static impact — flow-map-information

Source commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Profile default / Debug / Linux. Choose only the method you need; each separate card has up to 3 incoming and 3 outgoing distinct peers. Declarations mapped by path + containing span. Not a runtime trace. `assembly-joined` = unique assembly + documentation-ID match. Missing edge ≠ no dependency.

- [Jondo.Unity.Server.Network.GameNodeProxy.DispatchTypedAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Protocol.Game.GameFrame?, Jondo.Unity.Server.Network.GameEntryService, Jondo.Unity.Server.Handlers.CharacteristicsHandler?)](flow-map-information/01-dispatchtypedasync.md) — GameNodeProxy.cs:565; 24 in / 250 out
- [Jondo.Unity.Server.Network.GameEntryService.HandleAsync(Jondo.Unity.Protocol.Game.GameFrame)](flow-map-information/02-handleasync.md) — GameEntryService.cs:59; 14 in / 33 out
- [Jondo.Unity.Server.Network.GameEntryBackend.SendMapInformationAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.DbCharacter)](flow-map-information/03-sendmapinformationasync.md) — GameEntryBackend.cs:200; 0 in / 4 out
- [Jondo.Unity.Server.Network.MapInformationService.SendAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.DbCharacter)](flow-map-information/04-sendasync.md) — MapInformationService.cs:42; 16 in / 29 out
- [Jondo.Unity.Server.Network.MapInformationMessages.Snapshot(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.DbCharacter)](flow-map-information/05-snapshot.md) — MapInformationMessages.cs:92; 4 in / 9 out
- [Jondo.Unity.Server.Network.MapInformationMessages.LiveSource.Actors(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.DbCharacter)](flow-map-information/06-actors.md) — MapInformationMessages.cs:115; 0 in / 31 out
- [Jondo.Unity.Server.Network.MapInformationMessages.SendAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.DbCharacter)](flow-map-information/07-sendasync.md) — MapInformationMessages.cs:31; 5 in / 7 out
- [Jondo.Unity.Server.Network.MapInformationMessages.ShowTheRestAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.DbCharacter, long, int, System.Collections.Generic.HashSet&lt;long&gt;)](flow-map-information/08-showtherestasync.md) — MapInformationMessages.cs:59; 1 in / 3 out
- [Jondo.Unity.Server.Network.MapInformationService.RefreshActorsAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.DbCharacter)](flow-map-information/09-refreshactorsasync.md) — MapInformationService.cs:103; 13 in / 4 out
