# V216 static impact — flow-quest-progress

Source commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Profile default / Debug / Linux. Choose only the method you need; each separate card has up to 3 incoming and 3 outgoing distinct peers. Declarations mapped by path + containing span. Not a runtime trace. `assembly-joined` = unique assembly + documentation-ID match. Missing edge ≠ no dependency.

- [Jondo.Unity.Server.Network.PlayerActionDispatch.TryHandleAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Protocol.Game.GameRequest, int, Jondo.Unity.Server.Network.GameEntryService)](flow-quest-progress/01-tryhandleasync.md) — PlayerActionDispatch.cs:9; 2 in / 25 out
- [Jondo.Unity.Server.Handlers.QuestHandler.ObjectiveAsync(Jondo.Unity.Server.Network.GameSession, int, int)](flow-quest-progress/02-objectiveasync.md) — QuestHandler.cs:31; 1 in / 4 out
- [Jondo.Unity.World.Quests.QuestClaims.ClientMayClaim(Jondo.Unity.World.Quests.QuestObjective?, Jondo.Unity.World.Quests.QuestBinding?)](flow-quest-progress/03-clientmayclaim.md) — QuestClaims.cs:31; 15 in / 0 out
- [Jondo.Unity.Server.Managers.Quests.OnGatheredAsync(Jondo.Unity.Server.Network.GameSession, int, long, int)](flow-quest-progress/04-ongatheredasync.md) — Quests.cs:2303; 12 in / 6 out
- [Jondo.Unity.Server.Managers.Quests.TickAsync(Jondo.Unity.Server.Network.GameSession, int, int, int)](flow-quest-progress/05-tickasync.md) — Quests.cs:3370; 47 in / 14 out
- [Jondo.Unity.World.Quests.QuestLog.Tick(int, int, int)](flow-quest-progress/06-tick.md) — QuestProgress.cs:450; 24 in / 7 out
- [Jondo.Unity.Server.Managers.Quests.AfterMoveAsync(Jondo.Unity.Server.Network.GameSession, int, Jondo.Unity.World.Quests.QuestMove)](flow-quest-progress/07-aftermoveasync.md) — Quests.cs:3419; 1 in / 29 out
- [Jondo.Unity.Server.Managers.Quests.Save(int, Jondo.Unity.World.Quests.QuestRun)](flow-quest-progress/08-save.md) — Quests.cs:3686; 17 in / 3 out
- [Jondo.Unity.Server.DatabaseManager.SaveQuestProgress(long, Jondo.Unity.Server.DatabaseManager.QuestRow)](flow-quest-progress/09-savequestprogress.md) — DatabaseManager.cs:5580; 20 in / 1 out
- [Jondo.Unity.Server.Network.QuestStateService.SendProgressAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Protocol.Game.GameEvent)](flow-quest-progress/10-sendprogressasync.md) — QuestStateService.cs:38; 7 in / 5 out
- [Jondo.Unity.Server.Network.QuestStateService.PushAfterStepAsync(Jondo.Unity.Server.Network.GameSession, int)](flow-quest-progress/11-pushafterstepasync.md) — QuestStateService.cs:70; 1 in / 3 out
- [Jondo.Unity.Server.Network.QuestStateService.FlushProgressAsync(Jondo.Unity.Server.Network.GameSession)](flow-quest-progress/12-flushprogressasync.md) — QuestStateService.cs:88; 4 in / 3 out
- [Jondo.Unity.Server.Network.MapInformationService.SendAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.DbCharacter)](flow-quest-progress/13-sendasync.md) — MapInformationService.cs:42; 16 in / 29 out
