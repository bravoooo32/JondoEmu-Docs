# SaveQuestProgress

Source: [Jondo.Unity.Server/Managers/DatabaseManager.cs:5580](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5580) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 5580–5605.

20 incoming / 1 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Managers.Quests.Save(int, Jondo.Unity.World.Quests.QuestRun)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3686) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3694)
- ← [Jondo.Unity.Tests.Combat.EpicModeTests.Starting_again_takes_what_he_carries_and_leaves_the_rest()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/EpicModeTests.cs#L267) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/EpicModeTests.cs#L274) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.Quests.AlmanaxActivityVisibilityTests.Isidowe_colour_survives_reload_then_disappears_and_is_cleared_on_repeat(int, int, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/AlmanaxActivityVisibilityTests.cs#L77) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/AlmanaxActivityVisibilityTests.cs#L96) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.DatabaseManager.EnsureQuestCompletedAtColumn()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5613) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5584)

[Route impact index](../flow-quest-progress.md)
