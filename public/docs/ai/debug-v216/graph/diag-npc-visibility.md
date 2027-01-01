# V216 static impact — diag-npc-visibility

Source commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Profile default / Debug / Linux. Choose only the method you need; each separate card has up to 3 incoming and 3 outgoing distinct peers. Declarations mapped by path + containing span. Not a runtime trace. `assembly-joined` = unique assembly + documentation-ID match. Missing edge ≠ no dependency.

- [Jondo.Unity.Server.Managers.Npcs.VisibleNow(Jondo.Unity.Server.Managers.Npcs.Spawn)](diag-npc-visibility/01-visiblenow.md) — Npcs.cs:71; 54 in / 2 out
- [Jondo.Unity.Server.Managers.Npcs.VisibleAsThingsStand(Jondo.Unity.Server.Managers.Npcs.Spawn)](diag-npc-visibility/02-visibleasthingsstand.md) — Npcs.cs:75; 3 in / 12 out
- [Jondo.Unity.Server.Managers.Npcs.Read(Microsoft.Data.Sqlite.SqliteConnection)](diag-npc-visibility/03-read.md) — Npcs.cs:218; 1 in / 23 out
- [Jondo.Unity.Server.Managers.Npcs.Of(long)](diag-npc-visibility/04-of.md) — Npcs.cs:620; 93 in / 1 out
- [Jondo.Unity.Server.Managers.Npcs.Find(long, long)](diag-npc-visibility/05-find.md) — Npcs.cs:638; 5 in / 2 out
- [Jondo.Unity.Server.Managers.NpcDialogues.For(int, long)](diag-npc-visibility/06-for.md) — NpcDialogues.cs:87; 116 in / 2 out
- [Jondo.Unity.Server.Network.MapInformationMessages.LiveSource.Actors(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.DbCharacter)](diag-npc-visibility/07-actors.md) — MapInformationMessages.cs:115; 0 in / 31 out
