# Carga y visibilidad del mapa

De la petición al mapa, actores y hooks de llegada.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

Revisión estática del commit fijado, no traza runtime. Referencias y aliases comprobados en fuente; no mezclar perfiles.

## Cadena de ejecución

### 1. Distribución de red
GameNodeProxy reenvía a GameEntryService. Prioridad preparación de combate; otro mapId es obsoleto, vecino autorizado o cierre. En mapa actual termina vista vecina y requiere sesión en mapa y personaje existente. Backend aplica UpdateMapMutationAsync antes del servicio.
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:597](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L597) — `or Game.MapInformationRequest or Game.FightPingsRequest`
- [Jondo.Unity.Server/Network/GameEntryService.cs:149](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryService.cs#L149) — `case MapInformationRequest map:`
- [Jondo.Unity.Server/Network/GameEntryBackend.cs:200](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryBackend.cs#L200) — `public async Task SendMapInformationAsync`
### 2. Construcción del mapa
MapInformationService activa contexto de sesión, cierra ventanas, restaura sueño, prepara anomalía, envía marcas antes de actores y número de combates después. Snapshot reúne actores, subzona, obstáculos, casas, interactivos, estados, combates y caso específico. LiveSource incluye jugador, otros del ámbito, compañeros y actores visibles incluidos monstruos y PNJ.
- [Jondo.Unity.Server/Network/MapInformationService.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L42) — `internal async Task SendAsync(GameSession session, DbCharacter character)`
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:92](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L92) — `internal MapComplementaryInformationEvent Snapshot`
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:115](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L115) — `public IReadOnlyList<ActorPositionInformation> Actors`
### 3. Envío al cliente
Modo normal envía snapshot completo. Si DrawsNeighbours y más de un actor, envía dueño y lotes asíncronos. Cada lote relee Actors y comprueba generación, mapa y presencia; errores registrados y OwnActorsEnd en finally.
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L31) — `internal async Task SendAsync`
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L59) — `private async Task ShowTheRestAsync`
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L70) — `if (!StillSending(session, sending)`
### 4. Hooks de llegada
Tras mobiliario eventual y AreaFightModifierUpdateEvent, vacía progreso de misión, restaura pantallas y registra llegada; si cambia visibilidad PNJ, RefreshActorsAsync reenvía actores y modificador sin repetir hooks. Combate de entrada después de objetivos del mapa, luego logros/conquista y otras restauraciones.
- [Jondo.Unity.Server/Network/MapInformationService.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L63) — `await QuestStateService.FlushProgressAsync(session)`
- [Jondo.Unity.Server/Network/MapInformationService.cs:77](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L77) — `if (await backend.EnterQuestMapAsync`
- [Jondo.Unity.Server/Network/MapInformationService.cs:103](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L103) — `internal async Task RefreshActorsAsync`
- [Jondo.Unity.Server/Network/MapInformationService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L88) — `await backend.StartEntryFightAsync(session)`
## Datos y almacenamiento
- `session.MapId`, `MapManager.GetMapInfo`, `MapAudienceScope`, `Npcs.Of`
- La ruta principal no escribe tablas directamente; revisar dependencias indirectas.
## Mensajes y perfiles
| Message | 3.6.10.10 | 3.8.1.2 | 3.8.2.5 |
| --- | --- | --- | --- |
| `MapInformationRequest` | [jrh](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1471) | [jro](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1520) | [jsq](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1475) |
| `ContextReadyRequest` | [kmv](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L3327) | [kok](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L3376) | [kpx](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L3331) |
| `MapComplementaryInformationEvent` | [jss](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1623) | [jti](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1672) | [jrj](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1627) |
| `GameRolePlayShowActorsEvent` | [jsn](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1603) | [jst](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1652) | [jsh](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1607) |
| `AreaFightModifierUpdateEvent` | [lva](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L5808) | [lwm](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L5731) | [lyh](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L5762) |
## Pruebas a consultar (no ejecutadas en V5)
- [Jondo.Unity.Server.Tests/MapInformationServiceTests.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationServiceTests.cs#L19) — `Map_reply_preserves_all_hooks_and_furniture_placement_under_the_owners_existing_turn`
- [Jondo.Unity.Server.Tests/MapInformationServiceTests.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationServiceTests.cs#L43) — `Quest_arrival_that_changes_visible_npcs_replays_actors_once_after_quest_objectives`
- [Jondo.Unity.Server.Tests/MapInformationServiceTests.cs:124](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationServiceTests.cs#L124) — `Shared_service_keeps_two_owners_isolated_across_an_await`
## Riesgos de regresión
No repetir hooks de llegada en un refresco; conservar orden de marcas/dueño, ámbito de instancia y cancelación de lotes.
## Límites
Cubre respuesta del mapa actual; movimiento, teletransporte y combate no detallados. Tablas indirectas de actores no exhaustivas.
## Lectura adicional
- [Generación y reposición de monstruos](flow-monster-spawn.md)
- [debug-world](debug-world.md)
- [Progreso y validación de misiones](flow-quest-progress.md)
- [diag-npc-visibility](diag-npc-visibility.md)

## Pinned sources
