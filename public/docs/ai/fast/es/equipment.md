# Equipo rechazado / inventario

Registrar uid, modelo, posición, nivel y condiciones. MoveItemAsync valida propiedad, ranura y criterios; split/ocupantes, SaveItemPosition y actualización. No saltar criterios ni duplicar pilas.

Código fuente (ruta:línea) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/EquipmentHandler.cs:129 — `public static async Task<bool> MoveItemAsync(GameSession session, long uid, int position, bool sheet = true)`
- Jondo.Unity.Server/Handlers/EquipmentHandler.cs:213 — `if (loSuyo != null && !await ItemUseHandler.CriterionHoldsAsync(session, loSuyo))`
- Jondo.Unity.Server/Handlers/EquipmentHandler.cs:262 — `bool stored = DatabaseManager.SaveItemPosition(uid, position, session.CharacterId, wornEffects);`

Pruebas candidatas no ejecutadas:
- Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs:293 — `public async Task One_goes_on_and_the_other_stays_in_the_bag()`

Datos: world.db: CharacterItems.

Guía detallada V212: [V212](../../topics/es/flow-equipment.md).

[Impacto V214 (opcional)](../../impact/topics/equipment.json).
