# PlanRewards

Source: [Jondo.Unity.Server/Handlers/FightRewards.cs:141](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L141) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 141–287.

12 incoming / 57 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Handlers.FightHandler.EndFightAsync(Jondo.Unity.World.Fights.FightInstance)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14760) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14773)
- ← [Jondo.Unity.Tests.Combat.CombatExperienceTests.A_defeat_pays_nothing()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/CombatExperienceTests.cs#L89) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/CombatExperienceTests.cs#L106) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.Combat.CombatExperienceTests.A_shared_challenge_keeps_personal_wisdom()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/CombatExperienceTests.cs#L113) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/CombatExperienceTests.cs#L136) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.Handlers.FightHandler.RollLoot(Jondo.Unity.World.Fights.FightInstance, int, System.Collections.Generic.List&lt;Jondo.Unity.Server.Managers.RandomLoot.Drop&gt;, System.Collections.Generic.Dictionary&lt;int, int&gt;)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15874) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L206)
- → [Jondo.Unity.Server.Handlers.FightHandler.RouteSharedLoot(System.Collections.Generic.Dictionary&lt;long, Jondo.Unity.Server.Handlers.FightHandler.Reward&gt;)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L296) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L268)
- → [Jondo.Unity.Server.Handlers.TaxCollectorHandler.ShareTheBag(Jondo.Unity.World.Fights.FightInstance)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/TaxCollectorHandler.cs#L537) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L148)

[Route impact index](../diag-loot.md)
