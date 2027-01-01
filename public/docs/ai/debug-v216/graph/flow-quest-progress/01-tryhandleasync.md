# TryHandleAsync

Source: [Jondo.Unity.Server/Network/PlayerActionDispatch.cs:9](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L9) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 9–61.

2 incoming / 25 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Tests.Quests.FollowedQuestOrderTests.The_box_keeps_the_order_the_client_sends()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/FollowedQuestOrderTests.cs#L16) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/FollowedQuestOrderTests.cs#L30) · test-project candidate (not executed)
- ← [Jondo.Unity.Server.Network.GameNodeProxy.DispatchTypedAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Protocol.Game.GameFrame?, Jondo.Unity.Server.Network.GameEntryService, Jondo.Unity.Server.Handlers.CharacteristicsHandler?)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L565) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L582)

## Outgoing
- → [Jondo.Unity.Server.Handlers.QuestHandler.ObjectiveAsync(Jondo.Unity.Server.Network.GameSession, int, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L31) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L55)
- → [Jondo.Unity.Server.Handlers.GiftHandler.ClaimAsync(Jondo.Unity.Server.Network.GameSession, int, long)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GiftHandler.cs#L31) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L14)
- → [Jondo.Unity.Server.Handlers.GiftHandler.ClaimAllAsync(Jondo.Unity.Server.Network.GameSession, long)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GiftHandler.cs#L35) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L19)

[Route impact index](../flow-quest-progress.md)
