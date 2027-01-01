# MonsterGroup

Source: [Jondo.Unity.Server/Network/MapActorMessages.cs:84](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapActorMessages.cs#L84) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 84–116.

7 incoming / 6 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Tests.MapInformationMessagesTests.Monster_groups_detach_members_and_alternatives_and_keep_the_leaders_look_absent(bool)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationMessagesTests.cs#L48) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationMessagesTests.cs#L59) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.World.BlopEnclaveTests.The_lair_brings_the_royal_rainbow_blop_and_the_four_royals_to_whoever_comes()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/BlopEnclaveTests.cs#L75) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/BlopEnclaveTests.cs#L88) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.World.DungeonCompositionTests.A_room_counted_beside_its_boss_shows_one_alternative_per_count()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/DungeonCompositionTests.cs#L172) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/DungeonCompositionTests.cs#L180) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.Network.MapActorMessages.Roleplay(long, int, int, Jondo.Unity.Protocol.Game.EntityLook, Jondo.Unity.Protocol.Game.RolePlayActorCase)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapActorMessages.cs#L78) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapActorMessages.cs#L112)
- → [Jondo.Unity.Server.Network.MonsterMessages.Look(string, bool)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MonsterMessages.cs#L13) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapActorMessages.cs#L113)
- → [Member(Jondo.Unity.Server.Managers.MobSpawnManager.MobMember, bool)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapActorMessages.cs#L86) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapActorMessages.cs#L115)

[Route impact index](../flow-monster-spawn.md)
