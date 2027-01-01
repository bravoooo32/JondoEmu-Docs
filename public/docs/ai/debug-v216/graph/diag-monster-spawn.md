# V216 static impact — diag-monster-spawn

Source commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Profile default / Debug / Linux. Choose only the method you need; each separate card has up to 3 incoming and 3 outgoing distinct peers. Declarations mapped by path + containing span. Not a runtime trace. `assembly-joined` = unique assembly + documentation-ID match. Missing edge ≠ no dependency.

- [Jondo.Unity.Server.DatabaseManager.EnsureMobsSeeded(Microsoft.Data.Sqlite.SqliteConnection, Jondo.Unity.Server.MapManager.CellPreload?)](diag-monster-spawn/01-ensuremobsseeded.md) — DatabaseManager.cs:1163; 2 in / 11 out
- [Jondo.Unity.Server.DatabaseManager.PopulateMapMobs(Microsoft.Data.Sqlite.SqliteConnection, System.Collections.Generic.IReadOnlySet&lt;int&gt;?)](diag-monster-spawn/02-populatemapmobs.md) — DatabaseManager.cs:1314; 2 in / 8 out
- [Jondo.Unity.Server.Managers.MapMob.Read(Microsoft.Data.Sqlite.SqliteConnection)](diag-monster-spawn/03-read.md) — MapMob.cs:16; 3 in / 1 out
- [Jondo.Unity.Server.Managers.MobSpawnManager.InitializeAndSpawnAll(Jondo.Unity.Server.MapManager.CellPreload?)](diag-monster-spawn/04-initializeandspawnall.md) — MobSpawnManager.cs:427; 2 in / 64 out
- [Jondo.Unity.Server.Managers.MobSpawnManager.SeenBy(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.Managers.MobSpawnManager.MobGroup, long)](diag-monster-spawn/05-seenby.md) — MobSpawnManager.cs:331; 17 in / 2 out
- [Jondo.Unity.Server.Managers.MobSpawnManager.QuestOnly(long, int)](diag-monster-spawn/06-questonly.md) — MobSpawnManager.cs:1217; 9 in / 3 out
- [Jondo.Unity.Server.Managers.MobSpawnManager.LoadSubareaRosters(Microsoft.Data.Sqlite.SqliteConnection)](diag-monster-spawn/07-loadsubarearosters.md) — MobSpawnManager.cs:1242; 4 in / 0 out
- [Jondo.Unity.Server.Managers.MobSpawnManager.GetMobsForMap(long)](diag-monster-spawn/08-getmobsformap.md) — MobSpawnManager.cs:1523; 75 in / 8 out
- [Jondo.Unity.World.Content.MobGroupContent.AuthoredFile](diag-monster-spawn/09-authoredfile.md) — MobGroupContent.cs:141; 0 in / 0 out
- [Jondo.Unity.Server.Managers.MobSpawnManager.DressForEvents(long, System.Collections.Generic.List&lt;Jondo.Unity.Server.Managers.MobSpawnManager.MobGroup&gt;)](diag-monster-spawn/10-dressforevents.md) — MobSpawnManager.cs:1579; 3 in / 4 out
- [Jondo.Unity.Server.Managers.MobSpawnManager.GetSpawnableMonsterIds(long)](diag-monster-spawn/11-getspawnablemonsterids.md) — MobSpawnManager.cs:1607; 3 in / 7 out
- [Jondo.Unity.Server.Managers.MobSpawnManager.GenerateDynamicMobsForMap(long)](diag-monster-spawn/12-generatedynamicmobsformap.md) — MobSpawnManager.cs:1773; 1 in / 9 out
- [Jondo.Unity.Server.Managers.MobSpawnManager.RespawnOneGroup(long)](diag-monster-spawn/13-respawnonegroup.md) — MobSpawnManager.cs:1835; 7 in / 5 out
- [Jondo.Unity.Server.Managers.MonsterFlags.IsQuest(int)](diag-monster-spawn/14-isquest.md) — MonsterFlags.cs:50; 5 in / 1 out
- [Jondo.Unity.Server.Network.MapInformationMessages.LiveSource.Actors(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.DbCharacter)](diag-monster-spawn/15-actors.md) — MapInformationMessages.cs:115; 0 in / 31 out
- [Jondo.Unity.Server.Network.MapActorMessages.MonsterGroup(Jondo.Unity.Server.Managers.MobSpawnManager.MobGroup)](diag-monster-spawn/16-monstergroup.md) — MapActorMessages.cs:81; 5 in / 1 out
