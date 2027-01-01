# ObjectiveAsync

Source: [Jondo.Unity.Server/Handlers/QuestHandler.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L31) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 31–45.

1 incoming / 4 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Network.PlayerActionDispatch.TryHandleAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Protocol.Game.GameRequest, int, Jondo.Unity.Server.Network.GameEntryService)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L9) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L55)

## Outgoing
- → [Jondo.Unity.Server.Managers.Quests.TickAsync(Jondo.Unity.Server.Network.GameSession, int, int, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3370) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L44)
- → [Jondo.Unity.World.Quests.QuestClaims.ClientMayClaim(Jondo.Unity.World.Quests.QuestObjective?, Jondo.Unity.World.Quests.QuestBinding?)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Quests/QuestClaims.cs#L31) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L37)
- → [Jondo.Unity.World.Quests.QuestCatalogue.Objective(int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Quests/QuestCatalogue.cs#L411) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L37)

[Route impact index](../flow-quest-progress.md)
