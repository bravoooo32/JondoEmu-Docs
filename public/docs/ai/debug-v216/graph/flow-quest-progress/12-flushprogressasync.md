# FlushProgressAsync

Source: [Jondo.Unity.Server/Network/QuestStateService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L88) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 88–125.

4 incoming / 3 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Network.MapInformationService.SendAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.DbCharacter)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L42) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L63)
- ← [Jondo.Unity.Server.Tests.MapInformationServiceTests.Fight_quest_progress_is_replayed_after_map_and_before_arrival_hooks()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationServiceTests.cs#L211) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationServiceTests.cs#L221) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.Quests.QuestStateFlowTests.Woodcutter_victory_credits_the_objective_without_redrawing_quest_ui_in_combat()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs#L181) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs#L206) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.Network.SessionRegistry.StandsOnTheMap(Jondo.Unity.Server.Network.GameSession)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/SessionRegistry.cs#L244) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L90)
- → [Jondo.Unity.Server.Network.GameSession.SendAsync(Jondo.Unity.Protocol.Game.GameEvent)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameSession.cs#L152) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L106)
- → [Jondo.Unity.Server.Handlers.NpcHandler.PushAfterStepAsync(Jondo.Unity.Server.Network.GameSession, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/NpcHandler.cs#L1090) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L123)

[Route impact index](../flow-quest-progress.md)
