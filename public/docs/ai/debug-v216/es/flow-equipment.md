# Equipar un objeto y sincronizar inventario

**flow-equipment · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Objetivo
De mover un UID a estadísticas, aspecto y persistencia.

## Diagnóstico / flujo
1. ObjectSetPositionRequest pasa GameEntryDispatch.IsAllowed y MoveAsync activa sesión. UID cero ignorado, posición 0 es amuleto (no bolsa 63). Tras colocación de combate se rechaza movimiento y reenvía posición si conocida. Alimentar mascota legendaria puede consumir petición.
   [GameNodeProxy.cs:656](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L656) · [EquipmentHandler.cs:93](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L93) · [EquipmentHandler.cs:37](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L37)
2. MoveItemAsync comprueba vínculo, propietario UID, tipo recaudador, compatibilidad de hueco, duplicado set/Dofus, nivel y criterios. Validación precede mutación; vuelta a bolsa distinta. Rechazo corrige posición o error de nivel.
   [EquipmentHandler.cs:129](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L129) · [EquipmentHandler.cs:136](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L136) · [EquipmentHandler.cs:173](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L173) · [EquipmentHandler.cs:213](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L213)
3. Si pila y destino equipado, SplitOne crea UID para una unidad, anuncia cantidad restante y objeto nuevo, cambia UID de trabajo. Ocupantes previos vuelven a bolsa, fusión compatible sin fusionar con objeto entrante.
   [EquipmentHandler.cs:225](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L225) · [EquipmentHandler.cs:236](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L236) · [EquipmentHandler.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L42)
4. SaveItemPosition actualiza CharacterItems por UID Y CharacterId, posición y efectos opcionales (pozo de forjamagia). Equipment.Move modifica EquipmentItems; RememberWorn actualiza vista equipada aun si Move no conoce UID. El booleano SQL no siempre bloquea mutación en memoria; revisar fallo de persistencia.
   [EquipmentHandler.cs:262](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L262) · [DatabaseManager.cs:4173](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L4173) · [Equipment.cs:448](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Equipment.cs#L448) · [EquipmentHandler.cs:272](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L272)
5. ObjectMovementEvent indica posición; refresca armario, peso, presencia/aspecto, actitudes y set (SetUpdateEvent). Si known y sheet, envía características y refresca colocación; ExperienceLimitHandler informa bonus XP. Solo visual: revisar salidas.
   [EquipmentHandler.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L39) · [EquipmentHandler.cs:279](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L279) · [EquipmentHandler.cs:290](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L290) · [EquipmentHandler.cs:317](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L317) · [EquipmentHandler.cs:329](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L329)

## Datos y persistencia
`CharacterItems`, `ItemTemplates`, `SessionState.EquipmentItems`, `content/items/bound.json`, `ItemTemplates`, `ObjectSetPositionRequest`, `ObjectMovementEvent`, `ObjectDeletedEvent`, `ObjectAddedEvent`, `ObjectQuantityEvent`, `SetUpdateEvent`

SQL V217: [CharacterItems](../../sql-v217/tables/characteritems.md) · [ItemTemplates](../../sql-v217/tables/itemtemplates.md)


## Pruebas candidatas (no ejecutadas)
- [Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs:293](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L293) — One_goes_on_and_the_other_stays_in_the_bag
- [Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs:156](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L156) — A_failed_merge_keeps_the_destination_stack_and_caches_unchanged
- [Jondo.Unity.Tests/World/EquipLevelTests.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/EquipLevelTests.cs#L71) — Taking_something_off_is_never_refused

## Límites / invariantes
Probar UID ajeno, hueco inválido, pila, reemplazo y reconexión; no debilitar criterios. Comprobar memoria, SQL, peso y estadísticas por separado.
No cubre todos usos, borrados o intercambios; atomicidad de múltiples cambios no demostrada.

## Grafo V215: llamadas, llamadores e impactos
[Grafo V215: llamadas, llamadores e impactos](../graph/flow-equipment.md) · [JSON](../graph/flow-equipment.json). 8 selected roots, 19/19 evidence positions mapped to a containing declaration. No runtime tests.

[Guía detallada existente](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/es/flow-equipment.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/es/flow-equipment.md).

## Contrato de verificación
No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.
