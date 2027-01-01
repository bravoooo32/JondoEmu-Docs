# Carga y visibilidad del mapa

**flow-map-information · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Objetivo
De la petición al mapa, actores y hooks de llegada.

## Diagnóstico / flujo
1. GameNodeProxy reenvía a GameEntryService. Prioridad preparación de combate; otro mapId es obsoleto, vecino autorizado o cierre. En mapa actual termina vista vecina y requiere sesión en mapa y personaje existente. Backend aplica UpdateMapMutationAsync antes del servicio.
   [GameNodeProxy.cs:597](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L597) · [GameEntryService.cs:149](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryService.cs#L149) · [GameEntryBackend.cs:200](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryBackend.cs#L200)
2. MapInformationService activa contexto de sesión, cierra ventanas, restaura sueño, prepara anomalía, envía marcas antes de actores y número de combates después. Snapshot reúne actores, subzona, obstáculos, casas, interactivos, estados, combates y caso específico. LiveSource incluye jugador, otros del ámbito, compañeros y actores visibles incluidos monstruos y PNJ.
   [MapInformationService.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L42) · [MapInformationMessages.cs:92](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L92) · [MapInformationMessages.cs:115](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L115)
3. Modo normal envía snapshot completo. Si DrawsNeighbours y más de un actor, envía dueño y lotes asíncronos. Cada lote relee Actors y comprueba generación, mapa y presencia; errores registrados y OwnActorsEnd en finally.
   [MapInformationMessages.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L31) · [MapInformationMessages.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L59) · [MapInformationMessages.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L70)
4. Tras mobiliario eventual y AreaFightModifierUpdateEvent, vacía progreso de misión, restaura pantallas y registra llegada; si cambia visibilidad PNJ, RefreshActorsAsync reenvía actores y modificador sin repetir hooks. Combate de entrada después de objetivos del mapa, luego logros/conquista y otras restauraciones.
   [MapInformationService.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L63) · [MapInformationService.cs:77](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L77) · [MapInformationService.cs:103](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L103) · [MapInformationService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L88)

## Datos y persistencia
`session.MapId`, `MapManager.GetMapInfo`, `MapAudienceScope`, `Npcs.Of`, `MapInformationRequest`, `ContextReadyRequest`, `MapComplementaryInformationEvent`, `GameRolePlayShowActorsEvent`, `AreaFightModifierUpdateEvent`

## Pruebas candidatas (no ejecutadas)
- [Jondo.Unity.Server.Tests/MapInformationServiceTests.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationServiceTests.cs#L19) — Map_reply_preserves_all_hooks_and_furniture_placement_under_the_owners_existing_turn
- [Jondo.Unity.Server.Tests/MapInformationServiceTests.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationServiceTests.cs#L43) — Quest_arrival_that_changes_visible_npcs_replays_actors_once_after_quest_objectives
- [Jondo.Unity.Server.Tests/MapInformationServiceTests.cs:124](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationServiceTests.cs#L124) — Shared_service_keeps_two_owners_isolated_across_an_await

## Límites / invariantes
No repetir hooks de llegada en un refresco; conservar orden de marcas/dueño, ámbito de instancia y cancelación de lotes.
Cubre respuesta del mapa actual; movimiento, teletransporte y combate no detallados. Tablas indirectas de actores no exhaustivas.

## Grafo V215: llamadas, llamadores e impactos
[Grafo V215: llamadas, llamadores e impactos](../graph/flow-map-information.md) · [JSON](../graph/flow-map-information.json). 9 selected roots, 13/13 evidence positions mapped to a containing declaration. No runtime tests.

[Guía detallada existente](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/es/flow-map-information.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/es/flow-map-information.md).

## Contrato de verificación
No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.
