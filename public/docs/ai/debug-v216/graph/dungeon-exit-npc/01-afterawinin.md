# AfterAWinIn

Source: [Jondo.Unity.Server/Handlers/DungeonHandler.cs:553](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonHandler.cs#L553) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 553–574.

25 incoming / 6 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Tests.Quests.BrotherhoodLividHeartsTests.Both_towers_require_ordered_victory_heart_interaction_and_final_report()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/BrotherhoodLividHeartsTests.cs#L21) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/BrotherhoodLividHeartsTests.cs#L56) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.Quests.VulkaniaFinaleTests.Each_door_requires_two_complete_five_species_rooms_before_Malikila(long, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/VulkaniaFinaleTests.cs#L80) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/VulkaniaFinaleTests.cs#L91) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.Quests.VulkaniaHeroTests.Malikila_rewards_the_matching_exit_and_shares_the_daily_reset(int, int, long, long, int, int, int, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/VulkaniaHeroTests.cs#L98) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/VulkaniaHeroTests.cs#L140) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.Managers.DungeonManager.OfRoom(long)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonManager.cs#L1352) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonHandler.cs#L555)
- → [Jondo.Unity.Server.Managers.DungeonExitRooms.AfterBoss(long)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonExitRooms.cs#L54) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonHandler.cs#L560)
- → [Jondo.Unity.Server.Managers.DungeonManager.DungeonHub.AfterAWin(long, System.Collections.Generic.IReadOnlyCollection&lt;long&gt;)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonManager.cs#L65) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonHandler.cs#L565)

[Route impact index](../dungeon-exit-npc.md)
