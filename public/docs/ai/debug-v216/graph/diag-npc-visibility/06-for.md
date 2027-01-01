# For

Source: [Jondo.Unity.Server/Managers/NpcDialogues.cs:87](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/NpcDialogues.cs#L87) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 87–91.

116 incoming / 2 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Replay.Tests.QuestReplay.PlayAsync(Jondo.Unity.World.Quests.Quest)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Replay.Tests/QuestReplay.cs#L318) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Replay.Tests/QuestReplay.cs#L342) · test-project candidate (not executed)
- ← [Jondo.Unity.Replay.Tests.QuestReplay.HeldUpAsync(int, long, Jondo.Unity.World.Content.DialogueChoice)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Replay.Tests/QuestReplay.cs#L1018) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Replay.Tests/QuestReplay.cs#L1020) · test-project candidate (not executed)
- ← [Jondo.Unity.Replay.Tests.QuestReplay.TalkAsync(int, long\[\], System.Func&lt;long, Jondo.Unity.World.Content.DialogueChoice, bool&gt;, int, System.Func&lt;bool&gt;)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Replay.Tests/QuestReplay.cs#L2431) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Replay.Tests/QuestReplay.cs#L2457) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.Managers.NpcDialogues.Ensure()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/NpcDialogues.cs#L49) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/NpcDialogues.cs#L89)
- → [Jondo.Unity.World.Content.NpcDialogueContent.For(Jondo.Unity.World.Content.ContentStore&lt;Jondo.Unity.World.Content.NpcDialogueKey, Jondo.Unity.World.Content.NpcDialogue&gt;, int, long)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Content/NpcDialogueContent.cs#L1947) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/NpcDialogues.cs#L90)

[Route impact index](../diag-npc-visibility.md)
