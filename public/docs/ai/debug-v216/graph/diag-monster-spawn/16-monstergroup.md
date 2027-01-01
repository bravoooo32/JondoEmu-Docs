# MonsterGroup

Source: [Jondo.Unity.Server/Network/MapActorMessages.cs:81](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapActorMessages.cs#L81) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 81–82.

5 incoming / 1 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Network.MapInformationMessages.LiveSource.Actors(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.DbCharacter)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L115) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L132)
- ← [Jondo.Unity.Server.Handlers.FightHandler.FightOffTheMapAsync(Jondo.Unity.World.Fights.FightInstance)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightJoin.cs#L1168) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightJoin.cs#L1188)
- ← [Jondo.Unity.Server.Managers.CriterionActors.RefreshMatchingAsync(Jondo.Unity.Server.Network.GameSession, System.Func&lt;string, bool&gt;)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CriterionActors.cs#L183) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CriterionActors.cs#L194)

## Outgoing
- → [Jondo.Unity.Server.Network.MapActorMessages.MonsterGroup(Jondo.Unity.Server.Managers.MobSpawnManager.MobGroup, bool)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapActorMessages.cs#L84) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapActorMessages.cs#L82)

[Route impact index](../diag-monster-spawn.md)
