# Missing loot / drop chance

**loot · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Compare preview, grade rate, conditions, globalDrops and NoProspecting. PlanRewards → RollLoot with recipient context; then settlement and inventory. Nonzero chance does not guarantee a drop; do not globally increase rates.

Source (path:line) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/FightHandler.cs:15874 — `private static Dictionary<int, int> RollLoot(FightInstance fight, int extra,`
- Jondo.Unity.Server/Handlers/FightRewards.cs:206 — `else using (SessionContext.Push(session)) loot = RollLoot(fight, bonus.Drop, perfect, own);`
- Jondo.Unity.Server/Managers/DatabaseManager.cs:5346 — `internal static double DropPercentForGrade(System.Text.Json.JsonElement drop, int gradeIndex)`

Candidate tests not run:
- Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:34 — `public void Prospecting_belongs_to_the_player_who_rolls_the_loot()`

Data: world.db: MonsterTemplates, CharacterItems.

SQL V217: [MonsterTemplates](../../sql-v217/tables/monstertemplates.md) · [CharacterItems](../../sql-v217/tables/characteritems.md)



V212 detailed guide: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/en/diag-loot.md).

[V214 impact (optional)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/loot.json).


## V215 graph: calls, callers and impacts
[V215 graph: calls, callers and impacts](../graph/loot.md) · [JSON](../graph/loot.json). 3 selected roots, 3/3 evidence positions mapped to a containing declaration. No runtime tests.

[Existing detailed guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/en/loot.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/en/loot.md).

## Verification contract
Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
