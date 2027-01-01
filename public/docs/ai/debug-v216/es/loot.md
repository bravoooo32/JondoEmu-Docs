# Botín / drop ausente

**loot · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Comparar vista previa, tasa de grado, condiciones, globalDrops y NoProspecting. PlanRewards → RollLoot con contexto receptor; luego entrega e inventario. Probabilidad no nula no garantiza botín; no aumentar globalmente.

Código fuente (ruta:línea) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/FightHandler.cs:15874 — `private static Dictionary<int, int> RollLoot(FightInstance fight, int extra,`
- Jondo.Unity.Server/Handlers/FightRewards.cs:206 — `else using (SessionContext.Push(session)) loot = RollLoot(fight, bonus.Drop, perfect, own);`
- Jondo.Unity.Server/Managers/DatabaseManager.cs:5346 — `internal static double DropPercentForGrade(System.Text.Json.JsonElement drop, int gradeIndex)`

Pruebas candidatas no ejecutadas:
- Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:34 — `public void Prospecting_belongs_to_the_player_who_rolls_the_loot()`

Datos: world.db: MonsterTemplates, CharacterItems.

SQL V217: [MonsterTemplates](../../sql-v217/tables/monstertemplates.md) · [CharacterItems](../../sql-v217/tables/characteritems.md)



Guía detallada V212: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/es/diag-loot.md).

[Impacto V214 (opcional)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/loot.json).


## Grafo V215: llamadas, llamadores e impactos
[Grafo V215: llamadas, llamadores e impactos](../graph/loot.md) · [JSON](../graph/loot.json). 3 selected roots, 3/3 evidence positions mapped to a containing declaration. No runtime tests.

[Guía detallada existente](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/es/loot.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/es/loot.md).

## Contrato de verificación
No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.
