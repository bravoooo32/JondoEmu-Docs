# PayingMonsters

Source: [Jondo.Unity.Server/Handlers/FightRewards.cs:122](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L122) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 122–124.

6 incoming / 0 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Handlers.FightHandler.RollLoot(Jondo.Unity.World.Fights.FightInstance, int, System.Collections.Generic.List&lt;Jondo.Unity.Server.Managers.RandomLoot.Drop&gt;, System.Collections.Generic.Dictionary&lt;int, int&gt;)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15874) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15899)
- ← [Jondo.Unity.Server.Handlers.FightHandler.PlanRewards(Jondo.Unity.World.Fights.FightInstance)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L141) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L181)
- ← [Jondo.Unity.Tests.Combat.MonsterReviveAndPullTests.Calcines_revived_in_the_Magmatic_Steps_still_roll_their_soul_once_each()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/MonsterReviveAndPullTests.cs#L49) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/MonsterReviveAndPullTests.cs#L65) · test-project candidate (not executed)

## Outgoing
No retained sample.

[Route impact index](../flow-fight-rewards.md)
