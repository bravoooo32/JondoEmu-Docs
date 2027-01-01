# V216 static impact — diag-quest-stuck

Source commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Profile default / Debug / Linux. Choose only the method you need; each separate card has up to 3 incoming and 3 outgoing distinct peers. Declarations mapped by path + containing span. Not a runtime trace. `assembly-joined` = unique assembly + documentation-ID match. Missing edge ≠ no dependency.

- [Jondo.Unity.Server.Network.PlayerActionDispatch.TryHandleAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Protocol.Game.GameRequest, int, Jondo.Unity.Server.Network.GameEntryService)](diag-quest-stuck/01-tryhandleasync.md) — PlayerActionDispatch.cs:9; 2 in / 25 out
- [Jondo.Unity.Server.Managers.Quests.TickAsync(Jondo.Unity.Server.Network.GameSession, int, int, int)](diag-quest-stuck/02-tickasync.md) — Quests.cs:3370; 47 in / 14 out
- [Jondo.Unity.Server.Handlers.QuestHandler.ObjectiveAsync(Jondo.Unity.Server.Network.GameSession, int, int)](diag-quest-stuck/03-objectiveasync.md) — QuestHandler.cs:31; 1 in / 4 out
- [Jondo.Unity.Server.Network.QuestStateService.SendProgressAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Protocol.Game.GameEvent)](diag-quest-stuck/04-sendprogressasync.md) — QuestStateService.cs:38; 7 in / 5 out
- [Jondo.Unity.Server.Network.QuestStateService.PushAfterStepAsync(Jondo.Unity.Server.Network.GameSession, int)](diag-quest-stuck/05-pushafterstepasync.md) — QuestStateService.cs:70; 1 in / 3 out
- [Jondo.Unity.Server.Network.QuestStateService.FlushProgressAsync(Jondo.Unity.Server.Network.GameSession)](diag-quest-stuck/06-flushprogressasync.md) — QuestStateService.cs:88; 4 in / 3 out
