# Equipar un objeto y sincronizar inventario

De mover un UID a estadísticas, aspecto y persistencia.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

Revisión estática del commit fijado, no traza runtime. Referencias y aliases comprobados en fuente; no mezclar perfiles.

## Cadena de ejecución

### 1. Petición cliente
ObjectSetPositionRequest pasa GameEntryDispatch.IsAllowed y MoveAsync activa sesión. UID cero ignorado, posición 0 es amuleto (no bolsa 63). Tras colocación de combate se rechaza movimiento y reenvía posición si conocida. Alimentar mascota legendaria puede consumir petición.
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:656](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L656) — `case Game.ObjectSetPositionRequest position:`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:93](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L93) — `public static async Task MoveAsync`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:37](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L37) — `public const int Bag = 63`
### 2. Validación
MoveItemAsync comprueba vínculo, propietario UID, tipo recaudador, compatibilidad de hueco, duplicado set/Dofus, nivel y criterios. Validación precede mutación; vuelta a bolsa distinta. Rechazo corrige posición o error de nivel.
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:129](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L129) — `public static async Task<bool> MoveItemAsync`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:136](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L136) — `Managers.BoundItems.Refuses(session, uid, position)`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:173](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L173) — `!Managers.Equipment.MayGoIn(loSuyo.Template, position)`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:213](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L213) — `!await ItemUseHandler.CriterionHoldsAsync`
### 3. Pilas y reemplazo
Si pila y destino equipado, SplitOne crea UID para una unidad, anuncia cantidad restante y objeto nuevo, cambia UID de trabajo. Ocupantes previos vuelven a bolsa, fusión compatible sin fusionar con objeto entrante.
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:225](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L225) — `Managers.Equipment.SplitOne(session, stack)`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:236](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L236) — `Managers.Equipment.Occupants(session, position, uid)`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L42) — `private static async Task ReturnToBagAsync`
### 4. Persistencia
SaveItemPosition actualiza CharacterItems por UID Y CharacterId, posición y efectos opcionales (pozo de forjamagia). Equipment.Move modifica EquipmentItems; RememberWorn actualiza vista equipada aun si Move no conoce UID. El booleano SQL no siempre bloquea mutación en memoria; revisar fallo de persistencia.
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:262](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L262) — `bool stored = DatabaseManager.SaveItemPosition`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:4173](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L4173) — `public static bool SaveItemPosition`
- [Jondo.Unity.Server/Managers/Equipment.cs:448](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Equipment.cs#L448) — `public static bool Move(GameSession session`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:272](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L272) — `Managers.Equipment.RememberWorn(session, uid, position, moved?.Effects)`
### 5. Sincronización
ObjectMovementEvent indica posición; refresca armario, peso, presencia/aspecto, actitudes y set (SetUpdateEvent). Si known y sheet, envía características y refresca colocación; ExperienceLimitHandler informa bonus XP. Solo visual: revisar salidas.
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L39) — `private static Task MovedAsync`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:279](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L279) — `await InventoryMessages.WeighAsync(session)`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:290](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L290) — `await MapPresenceService.Live.RefreshAsync`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:317](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L317) — `await session.SendAsync(new Game.SetUpdateEvent`
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:329](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L329) — `await CharacteristicsMessages.Live.SendAsync(session)`
## Datos y almacenamiento
- `SessionState.EquipmentItems`, `content/items/bound.json`, `ItemTemplates`
- `CharacterItems`, `ItemTemplates`
## Mensajes y perfiles
| Message | 3.6.10.10 | 3.8.1.2 | 3.8.2.5 |
| --- | --- | --- | --- |
| `ObjectSetPositionRequest` | [iuk](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1068) | [ixj](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1172) | [iws](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1127) |
| `ObjectMovementEvent` | [ivq](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1274) | [ivr](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1323) | [iux](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1278) |
| `ObjectDeletedEvent` | [ium](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1093) | [ivu](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1197) | [iuh](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1152) |
| `ObjectAddedEvent` | [iua](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1056) | [iwn](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1160) | [iuu](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1115) |
| `ObjectQuantityEvent` | [ivj](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1240) | [ivs](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1289) | [iuv](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1244) |
| `SetUpdateEvent` | [iwd](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L7059) | [iul](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L6786) | [iwk](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L6924) |
## Pruebas a consultar (no ejecutadas en V5)
- [Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs:293](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L293) — `One_goes_on_and_the_other_stays_in_the_bag`
- [Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs:156](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L156) — `A_failed_merge_keeps_the_destination_stack_and_caches_unchanged`
- [Jondo.Unity.Tests/World/EquipLevelTests.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/EquipLevelTests.cs#L71) — `Taking_something_off_is_never_refused`
## Riesgos de regresión
Probar UID ajeno, hueco inválido, pila, reemplazo y reconexión; no debilitar criterios. Comprobar memoria, SQL, peso y estadísticas por separado.
## Límites
No cubre todos usos, borrados o intercambios; atomicidad de múltiples cambios no demostrada.
## Lectura adicional
- [change-inventory](change-inventory.md)
- [Botín y recompensas de combate](flow-fight-rewards.md)
- [debug-session](debug-session.md)

## Pinned sources
