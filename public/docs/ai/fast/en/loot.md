# Missing loot / drop chance

Compare preview, grade rate, conditions, globalDrops and NoProspecting. PlanRewards → RollLoot with recipient context; then settlement and inventory. Nonzero chance does not guarantee a drop; do not globally increase rates.

Source (path:line) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/FightHandler.cs:15874 — `private static Dictionary<int, int> RollLoot(FightInstance fight, int extra,`
- Jondo.Unity.Server/Handlers/FightRewards.cs:206 — `else using (SessionContext.Push(session)) loot = RollLoot(fight, bonus.Drop, perfect, own);`
- Jondo.Unity.Server/Managers/DatabaseManager.cs:5346 — `internal static double DropPercentForGrade(System.Text.Json.JsonElement drop, int gradeIndex)`

Candidate tests not run:
- Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:34 — `public void Prospecting_belongs_to_the_player_who_rolls_the_loot()`

Data: world.db: MonsterTemplates, CharacterItems.

V212 detailed guide: [V212](../../topics/en/diag-loot.md).

[V214 impact (optional)](../../impact/topics/loot.json).
