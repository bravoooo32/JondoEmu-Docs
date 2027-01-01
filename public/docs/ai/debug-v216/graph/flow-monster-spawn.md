# V216 static impact — flow-monster-spawn

Source commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Profile default / Debug / Linux. Choose only the method you need; each separate card has up to 3 incoming and 3 outgoing distinct peers. Declarations mapped by path + containing span. Not a runtime trace. `assembly-joined` = unique assembly + documentation-ID match. Missing edge ≠ no dependency.

- [Jondo.Unity.Server.Program.StartServicesAndWaitAsync()](flow-monster-spawn/01-startservicesandwaitasync.md) — Program.cs:125; 1 in / 79 out
- [Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)](flow-monster-spawn/02-initialize.md) — DatabaseManager.cs:23; 2 in / 39 out
- [Jondo.Unity.Server.DatabaseManager.EnsureMobsSeeded(Microsoft.Data.Sqlite.SqliteConnection, Jondo.Unity.Server.MapManager.CellPreload?)](flow-monster-spawn/03-ensuremobsseeded.md) — DatabaseManager.cs:1163; 2 in / 11 out
- [Jondo.Unity.Server.DatabaseManager.SubareasWithoutGroups(Microsoft.Data.Sqlite.SqliteConnection)](flow-monster-spawn/04-subareaswithoutgroups.md) — DatabaseManager.cs:1297; 1 in / 0 out
- [Jondo.Unity.Server.DatabaseManager.PopulateMapMobs(Microsoft.Data.Sqlite.SqliteConnection, System.Collections.Generic.IReadOnlySet&lt;int&gt;?)](flow-monster-spawn/05-populatemapmobs.md) — DatabaseManager.cs:1314; 2 in / 8 out
- [Jondo.Unity.Server.Managers.MobSpawnManager.InitializeAndSpawnAll(Jondo.Unity.Server.MapManager.CellPreload?)](flow-monster-spawn/06-initializeandspawnall.md) — MobSpawnManager.cs:427; 2 in / 64 out
- [Jondo.Unity.Server.Managers.MapMob.Read(Microsoft.Data.Sqlite.SqliteConnection)](flow-monster-spawn/07-read.md) — MapMob.cs:16; 3 in / 1 out
- [Jondo.Unity.Server.Managers.MobSpawnManager.GetMobsForMap(long)](flow-monster-spawn/08-getmobsformap.md) — MobSpawnManager.cs:1523; 75 in / 8 out
- [Jondo.Unity.Server.Managers.MobSpawnManager.GenerateDynamicMobsForMap(long)](flow-monster-spawn/09-generatedynamicmobsformap.md) — MobSpawnManager.cs:1773; 1 in / 9 out
- [Jondo.Unity.Server.Managers.MobSpawnManager.GetSpawnableMonsterIds(long)](flow-monster-spawn/10-getspawnablemonsterids.md) — MobSpawnManager.cs:1607; 3 in / 7 out
- [Jondo.Unity.Server.Managers.MobSpawnManager.BuildRandomGroup(long, System.Collections.Generic.List&lt;int&gt;, System.Collections.Generic.List&lt;int&gt;, System.Collections.Generic.HashSet&lt;int&gt;)](flow-monster-spawn/11-buildrandomgroup.md) — MobSpawnManager.cs:1649; 3 in / 22 out
- [Jondo.Unity.Server.Network.MapInformationMessages.LiveSource.Actors(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.DbCharacter)](flow-monster-spawn/12-actors.md) — MapInformationMessages.cs:115; 0 in / 31 out
- [Jondo.Unity.Server.Managers.MobSpawnManager.SeenBy(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.Managers.MobSpawnManager.MobGroup, long)](flow-monster-spawn/13-seenby.md) — MobSpawnManager.cs:331; 17 in / 2 out
- [Jondo.Unity.Server.Network.MapActorMessages.MonsterGroup(Jondo.Unity.Server.Managers.MobSpawnManager.MobGroup, bool)](flow-monster-spawn/14-monstergroup.md) — MapActorMessages.cs:84; 7 in / 6 out
- [Jondo.Unity.Server.Network.MapInformationMessages.Snapshot(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.DbCharacter)](flow-monster-spawn/15-snapshot.md) — MapInformationMessages.cs:92; 4 in / 9 out
- [Jondo.Unity.Server.Handlers.FightHandler.TerminarParaUnoAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.World.Fights.FightInstance, bool, bool)](flow-monster-spawn/16-terminarparaunoasync.md) — FightHandler.cs:14891; 2 in / 168 out
- [Jondo.Unity.Server.Managers.MobSpawnManager.RestoreWritten(long, long)](flow-monster-spawn/17-restorewritten.md) — MobSpawnManager.cs:1876; 3 in / 1 out
- [Jondo.Unity.Server.Managers.MobSpawnManager.RespawnOneGroup(long)](flow-monster-spawn/18-respawnonegroup.md) — MobSpawnManager.cs:1835; 7 in / 5 out
