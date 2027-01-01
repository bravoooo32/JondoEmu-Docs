# V216 static impact — flow-fight-rewards

Source commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Profile default / Debug / Linux. Choose only the method you need; each separate card has up to 3 incoming and 3 outgoing distinct peers. Declarations mapped by path + containing span. Not a runtime trace. `assembly-joined` = unique assembly + documentation-ID match. Missing edge ≠ no dependency.

- [Jondo.Unity.Server.Handlers.FightHandler.EndFightAsync(Jondo.Unity.World.Fights.FightInstance)](flow-fight-rewards/01-endfightasync.md) — FightHandler.cs:14760; 6 in / 23 out
- [Jondo.Unity.Server.Handlers.FightHandler.PlanRewards(Jondo.Unity.World.Fights.FightInstance)](flow-fight-rewards/02-planrewards.md) — FightRewards.cs:141; 12 in / 57 out
- [Jondo.Unity.Server.Handlers.FightHandler.PayingMonsters(Jondo.Unity.World.Fights.FightInstance)](flow-fight-rewards/03-payingmonsters.md) — FightRewards.cs:122; 6 in / 0 out
- [Jondo.Unity.Server.Handlers.FightHandler.ProspectingOf(Jondo.Unity.Server.Network.GameSession)](flow-fight-rewards/04-prospectingof.md) — FightRewards.cs:91; 8 in / 3 out
- [Jondo.Unity.Server.Handlers.FightHandler.DropMultiplier(int)](flow-fight-rewards/05-dropmultiplier.md) — FightRewards.cs:112; 7 in / 0 out
- [Jondo.Unity.Server.Handlers.FightHandler.RollLoot(Jondo.Unity.World.Fights.FightInstance, int, System.Collections.Generic.List&lt;Jondo.Unity.Server.Managers.RandomLoot.Drop&gt;, System.Collections.Generic.Dictionary&lt;int, int&gt;)](flow-fight-rewards/06-rollloot.md) — FightHandler.cs:15874; 2 in / 66 out
- [Jondo.Unity.Server.DatabaseManager.GetMonsterDrops(int, int)](flow-fight-rewards/07-getmonsterdrops.md) — DatabaseManager.cs:5318; 22 in / 8 out
- [Jondo.Unity.Server.DatabaseManager.DropPercentForGrade(System.Text.Json.JsonElement, int)](flow-fight-rewards/08-droppercentforgrade.md) — DatabaseManager.cs:5346; 1 in / 1 out
- [Jondo.Unity.Server.Managers.MonsterCatalogue.Read(Microsoft.Data.Sqlite.SqliteConnection)](flow-fight-rewards/09-read.md) — MonsterCatalogue.cs:59; 5 in / 1 out
- [Jondo.Unity.Server.Managers.MonsterTemplate.Drop.Percent(int)](flow-fight-rewards/10-percent.md) — MonsterCatalogue.cs:231; 6 in / 0 out
- [Jondo.Unity.Server.Managers.MonsterTemplate.Chances(System.Text.Json.JsonElement)](flow-fight-rewards/11-chances.md) — MonsterCatalogue.cs:255; 2 in / 6 out
- [Jondo.Unity.Server.Handlers.FightHandler.RouteSharedLoot(System.Collections.Generic.Dictionary&lt;long, Jondo.Unity.Server.Handlers.FightHandler.Reward&gt;)](flow-fight-rewards/12-routesharedloot.md) — FightRewards.cs:296; 5 in / 4 out
- [Jondo.Unity.Server.Handlers.FightHandler.TerminarParaUnoAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.World.Fights.FightInstance, bool, bool)](flow-fight-rewards/13-terminarparaunoasync.md) — FightHandler.cs:14891; 2 in / 168 out
- [Jondo.Unity.Server.Handlers.FightHandler.EntregarBotin(System.Collections.Generic.Dictionary&lt;int, int&gt;, out System.Collections.Generic.List&lt;Jondo.Unity.Server.PlayerItem&gt;, System.Collections.Generic.IReadOnlyList&lt;Jondo.Unity.Server.Managers.RandomLoot.Drop&gt;)](flow-fight-rewards/14-entregarbotin.md) — FightHandler.cs:16156; 3 in / 15 out
- [Jondo.Unity.Server.DatabaseManager.AddItemsToInventory(long, System.Collections.Generic.IReadOnlyDictionary&lt;int, int&gt;)](flow-fight-rewards/15-additemstoinventory.md) — DatabaseManager.cs:6426; 2 in / 9 out
- [Jondo.Unity.Server.DatabaseManager.AddPieceToInventory(long, int, string)](flow-fight-rewards/16-addpiecetoinventory.md) — DatabaseManager.cs:6479; 9 in / 7 out
