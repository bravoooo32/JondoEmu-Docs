# ExitForReply

Source: [Jondo.Unity.Server/Handlers/DungeonHandler.cs:590](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonHandler.cs#L590) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 590–597.

15 incoming / 3 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Tests.Quests.DungeonExitReplyTests.Belladone_gives_collars_only_once_and_the_real_exit_remains_available()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/DungeonExitReplyTests.cs#L137) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/DungeonExitReplyTests.cs#L173) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.World.AguabrialSanctuaryTests.The_porco_takes_the_winners_out_of_the_throne_room()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/AguabrialSanctuaryTests.cs#L44) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/AguabrialSanctuaryTests.cs#L49) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.World.KardorimExitTests.All_four_template_exit_replies_lead_outside(long)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/KardorimExitTests.cs#L169) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/KardorimExitTests.cs#L174) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.Managers.DungeonExitRooms.At(long)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonExitRooms.cs#L58) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonHandler.cs#L592)
- → [Jondo.Unity.Server.Managers.DungeonManager.Get(int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonManager.cs#L1348) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonHandler.cs#L595)
- → [Jondo.Unity.Server.Managers.DungeonManager.WayOut(Jondo.Unity.Server.Managers.DungeonManager.Dungeon)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonManager.cs#L1514) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonHandler.cs#L596)

[Route impact index](../dungeon-exit-npc.md)
