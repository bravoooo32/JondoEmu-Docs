# Progreso y validación de misiones

**flow-quest-progress · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Objetivo
De petición o evento del servidor a paso persistido y diario.

## Diagnóstico / flujo
1. Validación cliente pasa PlayerActionDispatch y ObjectiveAsync: IDs positivos; QuestClaims.ClientMayClaim exige objetivo conocido que servidor no vigila. Eventos propios (combate, recolección, llegada, diálogo), p. ej. OnGatheredAsync. No convertir victoria en petición cliente.
   [PlayerActionDispatch.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L55) · [QuestHandler.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L31) · [QuestClaims.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Quests/QuestClaims.cs#L31) · [Quests.cs:2303](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L2303)
2. TickAsync activa sesión, requiere Log, rastrea PNJ y llama QuestLog.Tick. Rechaza misión ausente/terminada, etapa desconocida, objetivo no incluido o hecho; contador parcial con amount y Needed > 1, si no añade Done. move.Nothing omite AfterMoveAsync.
   [Quests.cs:3370](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3370) · [QuestProgress.cs:450](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Quests/QuestProgress.cs#L450) · [QuestProgress.cs:466](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Quests/QuestProgress.cs#L466)
3. AfterMoveAsync guarda antes de notificar: Save serializa QuestLog.Pack(run), StepId, Finished y fecha. SaveQuestProgress escribe CharacterQuests. Distingue objetivo, fin de etapa y misión; paga etapa, refresca marcas/diario, deja de seguir e invoca logros/alineación. TickAsync aplica reglas order/beat de objetos.
   [Quests.cs:3419](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3419) · [Quests.cs:3686](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3686) · [DatabaseManager.cs:5580](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5580) · [DatabaseManager.cs:5589](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5589)
4. QuestStateService envía avance directo o lo encola al volver de combate; tutorial en combate vivo puede ser inmediato. PushAfterStepAsync difiere diálogo fuera de mapa; flush envía eventos y diálogos comprobando CharacterId. Reconexión relee diario persistido.
   [QuestStateService.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L38) · [QuestStateService.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L70) · [QuestStateService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L88) · [MapInformationService.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L63)

## Datos y persistencia
`CharacterQuests`, `QuestBook`, `QuestBindings`, `QuestLog`, `content/quests/`, `QuestObjectiveValidationRequest`, `QuestObjectiveValidatedEvent`, `QuestStepValidatedEvent`, `QuestValidatedEvent`, `QuestsEvent`, `NpcsMapQuestStatusUpdateEvent`

SQL V217: [CharacterQuests](../../sql-v217/tables/characterquests.md)


## Pruebas candidatas (no ejecutadas)
- [Jondo.Unity.Tests/Quests/QuestClaimsTests.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestClaimsTests.cs#L33) — An_objective_the_server_works_out_is_not_taken_on_the_clients_word
- [Jondo.Unity.Tests/Quests/QuestClaimsTests.cs:69](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestClaimsTests.cs#L69) — An_objective_the_catalogue_does_not_know_is_not_claimed
- [Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs:181](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs#L181) — Woodcutter_victory_credits_the_objective_without_redrawing_quest_ui_in_combat

## Límites / invariantes
No eludir guardia de petición; revisar objetivo, etapa, productor, recompensa y reemisión. Probar duplicado y reconexión; no avanzar misión antes del sorteo condicionado.
No enumera todo binding ni recompensa; revisar hooks de contenido especializados.

## Grafo V215: llamadas, llamadores e impactos
[Grafo V215: llamadas, llamadores e impactos](../graph/flow-quest-progress.md) · [JSON](../graph/flow-quest-progress.json). 13 selected roots, 15/15 evidence positions mapped to a containing declaration. No runtime tests.

[Guía detallada existente](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/es/flow-quest-progress.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/es/flow-quest-progress.md).

## Contrato de verificación
No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.
