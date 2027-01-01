# Equipment rejected / inventory

Record uid, template, position, level and criteria. MoveItemAsync validates ownership, slot and conditions, then split/occupants, SaveItemPosition and view updates. Do not bypass criteria or duplicate stacks.

Source (path:line) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/EquipmentHandler.cs:129 — `public static async Task<bool> MoveItemAsync(GameSession session, long uid, int position, bool sheet = true)`
- Jondo.Unity.Server/Handlers/EquipmentHandler.cs:213 — `if (loSuyo != null && !await ItemUseHandler.CriterionHoldsAsync(session, loSuyo))`
- Jondo.Unity.Server/Handlers/EquipmentHandler.cs:262 — `bool stored = DatabaseManager.SaveItemPosition(uid, position, session.CharacterId, wornEffects);`

Candidate tests not run:
- Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs:293 — `public async Task One_goes_on_and_the_other_stays_in_the_bag()`

Data: world.db: CharacterItems.

V212 detailed guide: [V212](../../topics/en/flow-equipment.md).

[V214 impact (optional)](../../impact/topics/equipment.json).
