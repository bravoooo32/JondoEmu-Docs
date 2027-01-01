# Objetivo de misión bloqueado

**quest-progress · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Identificar questId, objectiveId, criterio y productor (diálogo, combate, inventario). ObjectiveAsync rechaza validaciones del servidor; revisar bindings y QuestStateService si estado correcto pero UI obsoleta. No forzar objetivo.

Código fuente (ruta:línea) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/QuestHandler.cs:31 — `public static async Task ObjectiveAsync(GameSession session, int questId, int objectiveId)`
- Jondo.Unity.Server/Network/QuestStateService.cs:38 — `internal static Task SendProgressAsync(GameSession session, GameEvent message)`
- Jondo.Unity.Server/Managers/Quests.cs:3370 — `public static async Task TickAsync(GameSession session, int questId, int objectiveId,`

Pruebas candidatas no ejecutadas:
- Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs:181 — `public async Task Woodcutter_victory_credits_the_objective_without_redrawing_quest_ui_in_combat()`

Datos: content/quests/objectives.json; world.db: CharacterQuests.

SQL V217: [CharacterQuests](../../sql-v217/tables/characterquests.md)



Guía detallada V212: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/es/diag-quest-stuck.md).

[Impacto V214 (opcional)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/quest-progress.json).


## Grafo V215: llamadas, llamadores e impactos
[Grafo V215: llamadas, llamadores e impactos](../graph/quest-progress.md) · [JSON](../graph/quest-progress.json). 3 selected roots, 3/3 evidence positions mapped to a containing declaration. No runtime tests.

[Guía detallada existente](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/es/quest-progress.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/es/quest-progress.md).

## Contrato de verificación
No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.
