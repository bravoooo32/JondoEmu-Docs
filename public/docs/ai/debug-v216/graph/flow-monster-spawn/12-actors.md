# Actors

Source: [Jondo.Unity.Server/Network/MapInformationMessages.cs:115](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L115) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 115–169.

0 incoming / 31 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
No retained sample.

## Outgoing
- → [Jondo.Unity.Server.Managers.MobSpawnManager.GetMobsForMap(long)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1523) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L129)
- → [Jondo.Unity.Server.Managers.MobSpawnManager.SeenBy(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.Managers.MobSpawnManager.MobGroup, long)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L331) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L131)
- → [Jondo.Unity.Server.Network.MapActorMessages.Player(Jondo.Unity.Server.DbCharacter, int, int, long, Jondo.Unity.Server.Network.GameSession?)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapActorMessages.cs#L13) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L119)

[Route impact index](../flow-monster-spawn.md)
