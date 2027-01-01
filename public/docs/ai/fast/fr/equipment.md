# Équipement refusé / inventaire

Relever uid, template, position, niveau et critères. MoveItemAsync valide possession, slot et conditions, puis split/occupants, SaveItemPosition et mise à jour des vues. Ne pas contourner les critères ni dupliquer les stacks.

Code source (chemin:ligne) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/EquipmentHandler.cs:129 — `public static async Task<bool> MoveItemAsync(GameSession session, long uid, int position, bool sheet = true)`
- Jondo.Unity.Server/Handlers/EquipmentHandler.cs:213 — `if (loSuyo != null && !await ItemUseHandler.CriterionHoldsAsync(session, loSuyo))`
- Jondo.Unity.Server/Handlers/EquipmentHandler.cs:262 — `bool stored = DatabaseManager.SaveItemPosition(uid, position, session.CharacterId, wornEffects);`

Tests candidats non exécutés:
- Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs:293 — `public async Task One_goes_on_and_the_other_stays_in_the_bag()`

Données: world.db: CharacterItems.

Guide détaillé V212: [V212](../../topics/fr/flow-equipment.md).

[Impact V214 (optionnel)](../../impact/topics/equipment.json).
