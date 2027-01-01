# RestoreWritten

Source: [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1876](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1876) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 1876–1894.

3 incoming / 1 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Handlers.FightHandler.TerminarParaUnoAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.World.Fights.FightInstance, bool, bool)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14891) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15233)
- ← [Jondo.Unity.Tests.World.MonsterVetoTests.A_replenished_group_never_draws_the_monsters_of_a_written_quest_group()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L169) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L195) · test-project candidate (not executed)
- ← [Jondo.Unity.Server.Managers.VictoryRespawnGates.RestoreLaterAsync(Jondo.Unity.Server.Managers.VictoryRespawnGates.Entry, object)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/VictoryRespawnGates.cs#L165) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/VictoryRespawnGates.cs#L177)

## Outgoing
- → [Jondo.Unity.Server.Managers.MobSpawnManager.CloneOf(Jondo.Unity.Server.Managers.MobSpawnManager.MobGroup)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L2007) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1890)

[Route impact index](../flow-monster-spawn.md)
