# HandleLiveRequestAsync

Source: [Jondo.Unity.Server/Handlers/FightHandler.cs:2159](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L2159) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 2159–2199.

6 incoming / 4 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Tests.Combat.FightEndTests.A_bots_next_requests_leave_the_ending_to_the_persons_client()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/FightEndTests.cs#L313) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/FightEndTests.cs#L339) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.World.HeroCastsLikeHisOwnerTests.Table.Cast(Jondo.Unity.World.Fights.Fighter, int, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Heroes.Server/Tests/HeroCastsLikeHisOwnerTests.cs#L64) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Heroes.Server/Tests/HeroCastsLikeHisOwnerTests.cs#L67) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.World.HeroesAiFightTests.ObserveAutomaticHeroTurn(Jondo.Unity.Tests.World.HeroesAiTestWorld, Jondo.Unity.World.Fights.FightInstance, Jondo.Unity.World.Fights.Fighter, Jondo.Unity.World.Fights.Fighter)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Heroes.Server/Tests/HeroesAiFightTests.cs#L89) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Heroes.Server/Tests/HeroesAiFightTests.cs#L97) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.Network.GameEntryDispatch.IsAllowed(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Protocol.Game.GameRequest)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryDispatch.cs#L8) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L2161)
- → [Jondo.Unity.Server.Network.SessionContext.Push(Jondo.Unity.Server.Network.GameSession)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameSession.cs#L256) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L2162)
- → [Jondo.Unity.Server.Handlers.FightHandler.GetCurrentFight()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L2356) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L2163)

[Route impact index](../diag-protocol.md)
