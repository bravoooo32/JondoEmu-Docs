# V216 static impact — diag-player-presence

Source commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Profile default / Debug / Linux. Choose only the method you need; each separate card has up to 3 incoming and 3 outgoing distinct peers. Declarations mapped by path + containing span. Not a runtime trace. `assembly-joined` = unique assembly + documentation-ID match. Missing edge ≠ no dependency.

- [Jondo.Unity.Server.Network.MapPresenceService.AnnounceAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.DbCharacter)](diag-player-presence/01-announceasync.md) — MapPresenceService.cs:20; 2 in / 3 out
- [Jondo.Unity.Server.Network.MapPresenceService.TravelAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.Network.GameMapAudience, int?)](diag-player-presence/02-travelasync.md) — MapPresenceService.cs:39; 5 in / 9 out
- [Jondo.Unity.Server.Network.MapInformationService.SendAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.DbCharacter)](diag-player-presence/03-sendasync.md) — MapInformationService.cs:42; 16 in / 29 out
- [Jondo.Unity.Server.Network.MapInformationService.RefreshActorsAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.DbCharacter)](diag-player-presence/04-refreshactorsasync.md) — MapInformationService.cs:103; 13 in / 4 out
- [Jondo.Unity.Server.Network.MapInformationMessages.LiveSource.Actors(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.DbCharacter)](diag-player-presence/05-actors.md) — MapInformationMessages.cs:115; 0 in / 31 out
