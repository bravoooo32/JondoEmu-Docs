# Depurar objetos e inventario

Distinguir uso, movimiento, borrado, estado y mensajes.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Ruta de ejecución
GameNodeProxy despacha ObjectUseRequest a ItemUseHandler, ObjectDeleteRequest a DestroyItemHandler y ObjectSetPositionRequest a EquipmentHandler.MoveAsync tras IsAllowed. MoveItemAsync mueve por UID y posición. Equipment expone objetos de SessionState; InventoryMessages construye eventos y peso.

## Dónde modificar
Identificar UID de instancia, GID/template, cantidad y posición. Seguir servicio que modifica, persistencia y respuesta; no confundir plantilla con instancia. Si solo aspecto, revisar InventoryHandler.BuildLooks y pruebas de aspecto.

## Diagnóstico e invariantes
Probar objeto ausente, posición prohibida, cantidad inválida, rechazo sin mutación, movimiento válido y reconexión. Verificar peso/ficha y aislamiento.

## Pruebas a ejecutar
InventoryMessagesTests, InventoryLookTests, InventoryBoxesMigrationTests si afecta almacenamiento.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~InventoryMessagesTests|FullyQualifiedName~InventoryLookTests"
```

Comando propuesto; no ejecutado aquí.

## Pinned sources
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:628](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L628)
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:648](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L648)
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:93](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L93)
- [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:129](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L129)
- [Jondo.Unity.Server/Managers/Equipment.cs:79](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Equipment.cs#L79)
- [Jondo.Unity.Server/Network/InventoryMessages.cs:83](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/InventoryMessages.cs#L83)
- [Jondo.Unity.Server/Handlers/InventoryHandler.cs:14](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/InventoryHandler.cs#L14)
- [Jondo.Unity.Server.Tests/InventoryMessagesTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/InventoryMessagesTests.cs#L1)
- [Jondo.Unity.Server.Tests/InventoryLookTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/InventoryLookTests.cs#L1)
