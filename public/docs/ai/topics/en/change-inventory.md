# Debug items and inventory

Distinguish use, movement, deletion, state and messages.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Execution path
GameNodeProxy dispatches ObjectUseRequest to ItemUseHandler, ObjectDeleteRequest to DestroyItemHandler and ObjectSetPositionRequest to EquipmentHandler.MoveAsync after IsAllowed. MoveItemAsync handles movement by UID and position. Equipment exposes SessionState items; InventoryMessages builds events and weight updates.

## Where to change
Identify instance UID, template/GID, quantity and position. Trace the mutating service, persistence and reply; do not confuse template with instance. If appearance alone is wrong inspect InventoryHandler.BuildLooks and look tests.

## Diagnosis and invariants
Test missing object, forbidden position, invalid amount, no mutation on refusal, valid movement and reconnect. Verify weight/sheet refresh and recipient inventory isolation.

## Tests to run
InventoryMessagesTests, InventoryLookTests, InventoryBoxesMigrationTests if storage is affected.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~InventoryMessagesTests|FullyQualifiedName~InventoryLookTests"
```

Suggested command; not run here.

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
