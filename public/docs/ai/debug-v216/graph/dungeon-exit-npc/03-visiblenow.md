# VisibleNow

Source: [Jondo.Unity.Server/Managers/Npcs.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L71) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 71–73.

54 incoming / 2 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Tests.Quests.AlmanaxActivityVisibilityTests.Calendar_givers_survive_official_maps_and_only_offer_on_their_day_and_alignment()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/AlmanaxActivityVisibilityTests.cs#L25) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/AlmanaxActivityVisibilityTests.cs#L50) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.Quests.AlmanaxActivityVisibilityTests.Isidowe_colour_survives_reload_then_disappears_and_is_cleared_on_repeat(int, int, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/AlmanaxActivityVisibilityTests.cs#L77) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/AlmanaxActivityVisibilityTests.cs#L91) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.Quests.AlmanaxActivityVisibilityTests.Brakmar_fight_opponents_survive_official_layer_and_only_exist_while_their_objective_is_pending()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/AlmanaxActivityVisibilityTests.cs#L127) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/AlmanaxActivityVisibilityTests.cs#L141) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.Managers.Npcs.VisibleAsThingsStand(Jondo.Unity.Server.Managers.Npcs.Spawn)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L75) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L72)
- → [Jondo.Unity.Server.Managers.QuestHoles.StillWaits(Jondo.Unity.Server.Managers.Npcs.Spawn, System.Func&lt;bool&gt;)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/QuestHoles.cs#L56) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L73)

[Route impact index](../dungeon-exit-npc.md)
