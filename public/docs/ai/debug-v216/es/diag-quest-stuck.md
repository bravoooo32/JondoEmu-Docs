# Misión bloqueada u objetivo no validado

**diag-quest-stuck · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Objetivo
Un objetivo sigue activo tras una acción, combate o diálogo; el diario no se actualiza.

## Recopilar
- questId, stepId, objectiveId, acción exacta, personaje y estado antes/después, PNJ o monstruo, cliente y commit.
- Comparar estado servidor y diario tras volver al mapa y reconectar.

## Diagnóstico / flujo
1. Para petición cliente seguir PlayerActionDispatch hasta QuestHandler.ObjectiveAsync: QuestClaims.ClientMayClaim rechaza objetivos que debe acreditar el servidor. No eludir este control.
2. Consultar bindings/catálogo Quests para el tipo de objetivo real (diálogo, combate, inventario, etc.) y productor servidor; leer Quests.TickAsync y reglas de contenido. Distinguir disparador ausente de acción rechazada.
3. Si el progreso servidor es correcto pero interfaz desactualizada, leer QuestStateService.SendProgressAsync, PushAfterStepAsync y FlushProgressAsync. Al volver del combate se pueden diferir eventos y diálogos; no forzar envíos duplicados.

## Evidencia del código
- [Jondo.Unity.Server/Network/PlayerActionDispatch.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L55) — QuestObjectiveValidationRequest
- [Jondo.Unity.Server/Managers/Quests.cs:3370](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3370) — TickAsync
- [Jondo.Unity.Server/Handlers/QuestHandler.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L31) — ObjectiveAsync
- [Jondo.Unity.Server/Handlers/QuestHandler.cs:37](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L37) — ClientMayClaim
- [Jondo.Unity.Server/Network/QuestStateService.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L38) — SendProgressAsync
- [Jondo.Unity.Server/Network/QuestStateService.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L70) — PushAfterStepAsync
- [Jondo.Unity.Server/Network/QuestStateService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L88) — FlushProgressAsync

## Datos y persistencia
—

SQL V217: [CharacterQuests](../../sql-v217/tables/characterquests.md)


## Pruebas candidatas (no ejecutadas)
- [Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs:181](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs#L181) — Woodcutter_victory
- [Jondo.Unity.Server.Tests/QuestStateTests.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/QuestStateTests.cs#L33) — Journal_precedes

## Límites / invariantes
- Reproducir desde estado inicial válido, con acción incorrecta y correcta; comprobar una única validación y estado tras reconectar.
- Probar diario por separado y progreso durante combate o al volver al mapa.
QuestStateFlowTests.Woodcutter_victory_credits_the_objective_without_redrawing_quest_ui_in_combat ilustra la diferencia entre progreso y visualización.

## Grafo V215: llamadas, llamadores e impactos
[Grafo V215: llamadas, llamadores e impactos](../graph/diag-quest-stuck.md) · [JSON](../graph/diag-quest-stuck.json). 6 selected roots, 7/7 evidence positions mapped to a containing declaration. No runtime tests.

[Guía detallada existente](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/es/diag-quest-stuck.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/es/diag-quest-stuck.md).

## Contrato de verificación
No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.
