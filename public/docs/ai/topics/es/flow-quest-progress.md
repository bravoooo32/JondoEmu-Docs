# Progreso y validación de misiones

De petición o evento del servidor a paso persistido y diario.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

Revisión estática del commit fijado, no traza runtime. Referencias y aliases comprobados en fuente; no mezclar perfiles.

## Cadena de ejecución

### 1. Punto de entrada
Validación cliente pasa PlayerActionDispatch y ObjectiveAsync: IDs positivos; QuestClaims.ClientMayClaim exige objetivo conocido que servidor no vigila. Eventos propios (combate, recolección, llegada, diálogo), p. ej. OnGatheredAsync. No convertir victoria en petición cliente.
- [Jondo.Unity.Server/Network/PlayerActionDispatch.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L55) — `case QuestObjectiveValidationRequest claim:`
- [Jondo.Unity.Server/Handlers/QuestHandler.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L31) — `public static async Task ObjectiveAsync`
- [Jondo.Unity.World/Quests/QuestClaims.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Quests/QuestClaims.cs#L31) — `public static bool ClientMayClaim`
- [Jondo.Unity.Server/Managers/Quests.cs:2303](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L2303) — `public static async Task OnGatheredAsync`
### 2. Progreso interno
TickAsync activa sesión, requiere Log, rastrea PNJ y llama QuestLog.Tick. Rechaza misión ausente/terminada, etapa desconocida, objetivo no incluido o hecho; contador parcial con amount y Needed > 1, si no añade Done. move.Nothing omite AfterMoveAsync.
- [Jondo.Unity.Server/Managers/Quests.cs:3370](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3370) — `public static async Task TickAsync`
- [Jondo.Unity.World/Quests/QuestProgress.cs:450](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Quests/QuestProgress.cs#L450) — `public QuestMove Tick(int questId`
- [Jondo.Unity.World/Quests/QuestProgress.cs:466](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Quests/QuestProgress.cs#L466) — `if (wanted == null || !run.IncludesObjective`
### 3. Guardado y recompensas
AfterMoveAsync guarda antes de notificar: Save serializa QuestLog.Pack(run), StepId, Finished y fecha. SaveQuestProgress escribe CharacterQuests. Distingue objetivo, fin de etapa y misión; paga etapa, refresca marcas/diario, deja de seguir e invoca logros/alineación. TickAsync aplica reglas order/beat de objetos.
- [Jondo.Unity.Server/Managers/Quests.cs:3419](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3419) — `private static async Task AfterMoveAsync`
- [Jondo.Unity.Server/Managers/Quests.cs:3686](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3686) — `private static void Save(int questId, QuestRun run)`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5580](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5580) — `public static void SaveQuestProgress`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5589](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5589) — `INSERT INTO CharacterQuests (CharacterId, QuestId, StepId, Objectives, Completed, CompletedAt)`
### 4. Notificaciones
QuestStateService envía avance directo o lo encola al volver de combate; tutorial en combate vivo puede ser inmediato. PushAfterStepAsync difiere diálogo fuera de mapa; flush envía eventos y diálogos comprobando CharacterId. Reconexión relee diario persistido.
- [Jondo.Unity.Server/Network/QuestStateService.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L38) — `internal static Task SendProgressAsync`
- [Jondo.Unity.Server/Network/QuestStateService.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L70) — `internal static Task PushAfterStepAsync`
- [Jondo.Unity.Server/Network/QuestStateService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L88) — `internal static async Task FlushProgressAsync`
- [Jondo.Unity.Server/Network/MapInformationService.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L63) — `await QuestStateService.FlushProgressAsync(session)`
## Datos y almacenamiento
- `QuestBook`, `QuestBindings`, `QuestLog`, `content/quests/`
- `CharacterQuests`
## Mensajes y perfiles
| Message | 3.6.10.10 | 3.8.1.2 | 3.8.2.5 |
| --- | --- | --- | --- |
| `QuestObjectiveValidationRequest` | [idw](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L215) | [ieo](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L313) | [ied](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L266) |
| `QuestObjectiveValidatedEvent` | [ieb](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L10692) | [ifb](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L10335) | [ieb](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L10471) |
| `QuestStepValidatedEvent` | [idz](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L8754) | [iff](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L8422) | [iex](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L8560) |
| `QuestValidatedEvent` | [ied](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L8766) | [ifi](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L8434) | [idq](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L8572) |
| `QuestsEvent` | [idr](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L6680) | [ifs](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L6407) | [idx](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L6545) |
| `NpcsMapQuestStatusUpdateEvent` | [iom](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L6854) | [ipb](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L6581) | [ipm](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L6719) |
## Pruebas a consultar (no ejecutadas en V5)
- [Jondo.Unity.Tests/Quests/QuestClaimsTests.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestClaimsTests.cs#L33) — `An_objective_the_server_works_out_is_not_taken_on_the_clients_word`
- [Jondo.Unity.Tests/Quests/QuestClaimsTests.cs:69](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestClaimsTests.cs#L69) — `An_objective_the_catalogue_does_not_know_is_not_claimed`
- [Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs:181](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs#L181) — `Woodcutter_victory_credits_the_objective_without_redrawing_quest_ui_in_combat`
## Riesgos de regresión
No eludir guardia de petición; revisar objetivo, etapa, productor, recompensa y reemisión. Probar duplicado y reconexión; no avanzar misión antes del sorteo condicionado.
## Límites
No enumera todo binding ni recompensa; revisar hooks de contenido especializados.
## Lectura adicional
- [diag-quest-stuck](diag-quest-stuck.md)
- [change-quest](change-quest.md)
- [Botín y recompensas de combate](flow-fight-rewards.md)
- [Carga y visibilidad del mapa](flow-map-information.md)

## Pinned sources
