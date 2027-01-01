# RespawnOneGroup

Source: [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1835](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1835) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 1835–1864.

7 incoming / 5 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Tests.World.MonsterVetoTests.Incarnam_mine_spawns_and_replenishes_aminitas(long)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L117) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L131) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.World.MonsterVetoTests.Astrub_sewers_load_and_replenish_their_groups()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L142) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L154) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.World.MonsterVetoTests.A_replenished_group_never_draws_the_monsters_of_a_written_quest_group()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L169) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L185) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.Managers.MobSpawnManager.GetSpawnableMonsterIds(long)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1607) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1853)
- → [Jondo.Unity.Server.Managers.MobSpawnManager.DressForEvents(long, System.Collections.Generic.List&lt;Jondo.Unity.Server.Managers.MobSpawnManager.MobGroup&gt;)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1579) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1861)
- → [Jondo.Unity.Server.Managers.MobSpawnManager.InRetreat(long)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L2726) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1854)

[Route impact index](../diag-monster-spawn.md)
