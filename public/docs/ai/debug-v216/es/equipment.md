# Equipo rechazado / inventario

**equipment · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Registrar uid, modelo, posición, nivel y condiciones. MoveItemAsync valida propiedad, ranura y criterios; split/ocupantes, SaveItemPosition y actualización. No saltar criterios ni duplicar pilas.

Código fuente (ruta:línea) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/EquipmentHandler.cs:129 — `public static async Task<bool> MoveItemAsync(GameSession session, long uid, int position, bool sheet = true)`
- Jondo.Unity.Server/Handlers/EquipmentHandler.cs:213 — `if (loSuyo != null && !await ItemUseHandler.CriterionHoldsAsync(session, loSuyo))`
- Jondo.Unity.Server/Handlers/EquipmentHandler.cs:262 — `bool stored = DatabaseManager.SaveItemPosition(uid, position, session.CharacterId, wornEffects);`

Pruebas candidatas no ejecutadas:
- Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs:293 — `public async Task One_goes_on_and_the_other_stays_in_the_bag()`

Datos: world.db: CharacterItems.

SQL V217: [CharacterItems](../../sql-v217/tables/characteritems.md)



Guía detallada V212: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/es/flow-equipment.md).

[Impacto V214 (opcional)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/equipment.json).


## Grafo V215: llamadas, llamadores e impactos
[Grafo V215: llamadas, llamadores e impactos](../graph/equipment.md) · [JSON](../graph/equipment.json). 1 selected roots, 1/1 evidence positions mapped to a containing declaration. No runtime tests.

[Guía detallada existente](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/es/equipment.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/es/equipment.md).

## Contrato de verificación
No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.
