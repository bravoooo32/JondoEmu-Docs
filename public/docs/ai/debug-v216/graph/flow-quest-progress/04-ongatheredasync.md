# OnGatheredAsync

Source: [Jondo.Unity.Server/Managers/Quests.cs:2303](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L2303) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 2303–2324.

12 incoming / 6 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Replay.Tests.QuestReplay.ByUsingAsync(Jondo.Unity.World.Quests.QuestObjective, Jondo.Unity.World.Quests.QuestBinding?, System.Func&lt;bool&gt;)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Replay.Tests/QuestReplay.cs#L2642) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Replay.Tests/QuestReplay.cs#L2683) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.Quests.TebesEnutrosorQuestTests.Counterfeit_kamas_five_barrels_any_order_and_Nidas_handover()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/TebesEnutrosorQuestTests.cs#L123) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/TebesEnutrosorQuestTests.cs#L159) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.Quests.TebesOcreAmberTests.Queen_Nyee_native_loot_awards_exactly_one_black_egg()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/TebesOcreAmberTests.cs#L26) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/TebesOcreAmberTests.cs#L48) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.Network.SessionContext.Push(Jondo.Unity.Server.Network.GameSession)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameSession.cs#L256) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L2305)
- → [Jondo.Unity.Server.Managers.Equipment.HowMany(Jondo.Unity.Server.Network.GameSession, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Equipment.cs#L1049) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L2320)
- → [Jondo.Unity.Server.Managers.Quests.CloseAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.World.Quests.QuestBinding, System.Func&lt;System.Threading.Tasks.Task&lt;bool&gt;&gt;?)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L1395) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L2321)

[Route impact index](../flow-quest-progress.md)
