# Objetivo de misión bloqueado

Identificar questId, objectiveId, criterio y productor (diálogo, combate, inventario). ObjectiveAsync rechaza validaciones del servidor; revisar bindings y QuestStateService si estado correcto pero UI obsoleta. No forzar objetivo.

Código fuente (ruta:línea) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/QuestHandler.cs:31 — `public static async Task ObjectiveAsync(GameSession session, int questId, int objectiveId)`
- Jondo.Unity.Server/Network/QuestStateService.cs:38 — `internal static Task SendProgressAsync(GameSession session, GameEvent message)`
- Jondo.Unity.Server/Managers/Quests.cs:3370 — `public static async Task TickAsync(GameSession session, int questId, int objectiveId,`

Pruebas candidatas no ejecutadas:
- Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs:181 — `public async Task Woodcutter_victory_credits_the_objective_without_redrawing_quest_ui_in_combat()`

Datos: content/quests/objectives.json; world.db: CharacterQuests.

Guía detallada V212: [V212](../../topics/es/diag-quest-stuck.md).

[Impacto V214 (opcional)](../../impact/topics/quest-progress.json).
