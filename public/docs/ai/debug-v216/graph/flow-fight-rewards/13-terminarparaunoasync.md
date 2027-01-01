# TerminarParaUnoAsync

Source: [Jondo.Unity.Server/Handlers/FightHandler.cs:14891](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14891) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 14891–15394.

2 incoming / 168 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Handlers.FightHandler.GoesOnWithoutHimAsync(System.Net.Sockets.NetworkStream, Jondo.Unity.World.Fights.FightInstance, Jondo.Unity.World.Fights.Fighter, System.Collections.Generic.List&lt;Jondo.Unity.World.Fights.Fighter&gt;)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14611) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14620)

## Outgoing
- → [Jondo.Unity.Server.Handlers.FightHandler.EntregarBotin(System.Collections.Generic.Dictionary&lt;int, int&gt;, out System.Collections.Generic.List&lt;Jondo.Unity.Server.PlayerItem&gt;, System.Collections.Generic.IReadOnlyList&lt;Jondo.Unity.Server.Managers.RandomLoot.Drop&gt;)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L16156) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15001)
- → [Jondo.Unity.Server.Network.SessionContext.Push(Jondo.Unity.Server.Network.GameSession)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameSession.cs#L256) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14894)
- → [Jondo.Unity.Server.Handlers.ChallengeWatcher.FightEndedAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.World.Fights.FightInstance, bool)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/ChallengeWatcher.cs#L1367) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14906)

[Route impact index](../flow-fight-rewards.md)
