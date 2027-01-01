# UseAsync

Source: [Jondo.Unity.Server/Handlers/InteractiveActionHandler.cs:41](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/InteractiveActionHandler.cs#L41) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 41–553.

41 incoming / 162 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Replay.Tests.QuestReplay.ClickAsync(long, int, bool, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Replay.Tests/QuestReplay.cs#L2583) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Replay.Tests/QuestReplay.cs#L2594) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.Quests.ArmsAgainstDestinyTests.Press(Jondo.Unity.Tests.Economy.ClientPipe, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/ArmsAgainstDestinyTests.cs#L236) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/ArmsAgainstDestinyTests.cs#L237) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.Quests.ForestDragonTests.Press(Jondo.Unity.Tests.Economy.ClientPipe, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/ForestDragonTests.cs#L197) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/ForestDragonTests.cs#L198) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.Handlers.BinHandler.OpenAsync(Jondo.Unity.Server.Network.GameSession, int, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/BinHandler.cs#L35) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/InteractiveActionHandler.cs#L453)
- → [Jondo.Unity.Server.Network.SessionContext.Push(Jondo.Unity.Server.Network.GameSession)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameSession.cs#L256) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/InteractiveActionHandler.cs#L43)
- → [Jondo.Unity.Server.Managers.InteractiveRegistry.TryResolveUse(long, int, int, out Jondo.Unity.Server.Managers.RegisteredInteractive, out Jondo.Unity.Server.Managers.InteractiveAction)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/InteractiveRegistry.cs#L797) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/InteractiveActionHandler.cs#L52)

[Route impact index](../interactive-bin.md)
