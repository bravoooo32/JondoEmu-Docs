# Butin / drop absent

Comparer aperçu, taux du grade, conditions, globalDrops et NoProspecting. PlanRewards → RollLoot avec contexte bénéficiaire, puis attribution et inventaire. Probabilité non nulle ≠ drop garanti; ne pas augmenter globalement.

Code source (chemin:ligne) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/FightHandler.cs:15874 — `private static Dictionary<int, int> RollLoot(FightInstance fight, int extra,`
- Jondo.Unity.Server/Handlers/FightRewards.cs:206 — `else using (SessionContext.Push(session)) loot = RollLoot(fight, bonus.Drop, perfect, own);`
- Jondo.Unity.Server/Managers/DatabaseManager.cs:5346 — `internal static double DropPercentForGrade(System.Text.Json.JsonElement drop, int gradeIndex)`

Tests candidats non exécutés:
- Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:34 — `public void Prospecting_belongs_to_the_player_who_rolls_the_loot()`

Données: world.db: MonsterTemplates, CharacterItems.

Guide détaillé V212: [V212](../../topics/fr/diag-loot.md).

[Impact V214 (optionnel)](../../impact/topics/loot.json).
