# Équipement refusé / inventaire

**equipment · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Relever uid, template, position, niveau et critères. MoveItemAsync valide possession, slot et conditions, puis split/occupants, SaveItemPosition et mise à jour des vues. Ne pas contourner les critères ni dupliquer les stacks.

Code source (chemin:ligne) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/EquipmentHandler.cs:129 — `public static async Task<bool> MoveItemAsync(GameSession session, long uid, int position, bool sheet = true)`
- Jondo.Unity.Server/Handlers/EquipmentHandler.cs:213 — `if (loSuyo != null && !await ItemUseHandler.CriterionHoldsAsync(session, loSuyo))`
- Jondo.Unity.Server/Handlers/EquipmentHandler.cs:262 — `bool stored = DatabaseManager.SaveItemPosition(uid, position, session.CharacterId, wornEffects);`

Tests candidats non exécutés:
- Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs:293 — `public async Task One_goes_on_and_the_other_stays_in_the_bag()`

Données: world.db: CharacterItems.

SQL V217: [CharacterItems](../../sql-v217/tables/characteritems.md)



Guide détaillé V212: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/fr/flow-equipment.md).

[Impact V214 (optionnel)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/equipment.json).


## Graphe V215 : appels, appelants et impacts
[Graphe V215 : appels, appelants et impacts](../graph/equipment.md) · [JSON](../graph/equipment.json). 1 selected roots, 1/1 evidence positions mapped to a containing declaration. No runtime tests.

[Guide détaillé existant](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/fr/equipment.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/fr/equipment.md).

## Contrat de vérification
Ne pas supposer que le bug est causé par une référence. Ouvre le code du commit, vérifie les conditions et les données, puis propose une correction minimale et un test ciblé. Ne prétends pas avoir compilé ou exécuté sans résultat.
