# ComposeDungeonRoom

Source: [Jondo.Unity.Server/Managers/MobSpawnManager.cs:845](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L845) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 845–929.

7 incoming / 39 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Room(int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/WaveRowTests.cs#L323) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/WaveRowTests.cs#L324) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.Combat.WaveRowTests.A_dimension_dungeon_s_room_is_composed_as_before()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/WaveRowTests.cs#L362) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/WaveRowTests.cs#L372) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.Combat.WaveRowTests.Planned(int, long, int, System.Collections.Generic.IReadOnlyList&lt;int&gt;)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/WaveRowTests.cs#L502) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/WaveRowTests.cs#L507) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.Managers.MobSpawnManager.RoomRoster(Jondo.Unity.Server.Managers.DungeonManager.Dungeon, long, System.Collections.Generic.IReadOnlyList&lt;int&gt;, System.Collections.Generic.IReadOnlyList&lt;int&gt;, System.Func&lt;int, bool&gt;)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1033) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L892)
- → [Jondo.Unity.Server.MapManager.IsCellWalkable(long, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MapManager.cs#L728) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L850)
- → [Jondo.Unity.Server.Managers.AdventureMode.IsAdventureMap(long)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AdventureMode.cs#L91) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L852)

[Route impact index](../dungeon-archmonster.md)
