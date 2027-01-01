# FightOverForTheWorldAsync

Source: [Jondo.Unity.Server/Handlers/FightHandler.cs:14809](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14809) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 14809–14823.

2 incoming / 5 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Handlers.FightHandler.EndFightAsync(Jondo.Unity.World.Fights.FightInstance)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14760) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14802)
- ← [Jondo.Unity.Server.Handlers.FightHandler.LeavePlacementAsync(Jondo.Unity.World.Fights.FightInstance)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightJoin.cs#L1026) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightJoin.cs#L1074)

## Outgoing
- → [Jondo.Unity.Server.Handlers.ConquestHandler.AggressionEndedAsync(Jondo.Unity.World.Fights.FightInstance, bool)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/ConquestHandler.cs#L506) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14813)
- → [Jondo.Unity.Server.Handlers.AlignmentWar.AnnounceAsync(Jondo.Unity.World.Fights.FightInstance, bool)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/AlignmentWar.cs#L81) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14814)
- → [Jondo.Unity.Server.Handlers.AllianceFights.CloseAsync(Jondo.Unity.World.Fights.FightInstance)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/AllianceFights.cs#L107) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14816)

[Route impact index](../diag-fight-end.md)
