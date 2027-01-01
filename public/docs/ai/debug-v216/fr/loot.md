# Butin / drop absent

**loot · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Comparer aperçu, taux du grade, conditions, globalDrops et NoProspecting. PlanRewards → RollLoot avec contexte bénéficiaire, puis attribution et inventaire. Probabilité non nulle ≠ drop garanti; ne pas augmenter globalement.

Code source (chemin:ligne) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/FightHandler.cs:15874 — `private static Dictionary<int, int> RollLoot(FightInstance fight, int extra,`
- Jondo.Unity.Server/Handlers/FightRewards.cs:206 — `else using (SessionContext.Push(session)) loot = RollLoot(fight, bonus.Drop, perfect, own);`
- Jondo.Unity.Server/Managers/DatabaseManager.cs:5346 — `internal static double DropPercentForGrade(System.Text.Json.JsonElement drop, int gradeIndex)`

Tests candidats non exécutés:
- Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:34 — `public void Prospecting_belongs_to_the_player_who_rolls_the_loot()`

Données: world.db: MonsterTemplates, CharacterItems.

SQL V217: [MonsterTemplates](../../sql-v217/tables/monstertemplates.md) · [CharacterItems](../../sql-v217/tables/characteritems.md)



Guide détaillé V212: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/fr/diag-loot.md).

[Impact V214 (optionnel)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/loot.json).


## Graphe V215 : appels, appelants et impacts
[Graphe V215 : appels, appelants et impacts](../graph/loot.md) · [JSON](../graph/loot.json). 3 selected roots, 3/3 evidence positions mapped to a containing declaration. No runtime tests.

[Guide détaillé existant](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/fr/loot.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/fr/loot.md).

## Contrat de vérification
Ne pas supposer que le bug est causé par une référence. Ouvre le code du commit, vérifie les conditions et les données, puis propose une correction minimale et un test ciblé. Ne prétends pas avoir compilé ou exécuté sans résultat.
