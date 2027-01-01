# Déboguer les objets et l’inventaire

Distinguer usage, déplacement, suppression, état et messages.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chemin d’exécution
GameNodeProxy distribue ObjectUseRequest à ItemUseHandler, ObjectDeleteRequest à DestroyItemHandler et ObjectSetPositionRequest à EquipmentHandler.MoveAsync après IsAllowed. EquipmentHandler.MoveItemAsync traite un déplacement par UID et position. Equipment expose les objets du SessionState ; InventoryMessages construit les événements et les actualisations de poids.

## Où modifier
Identifier l’UID de l’instance, le GID/template, la quantité et la position. Suivre le service qui modifie l’objet, son écriture et les messages renvoyés ; ne pas confondre template et instance. Si le bug ne concerne que l’apparence, inspecter InventoryHandler.BuildLooks et les tests de look.

## Diagnostic et invariants
Tester objet absent, position interdite, quantité invalide, refus sans mutation, déplacement valide et reconnexion. Vérifier actualisation poids/fiche et isolation de l’inventaire du receveur.

## Tests à exécuter
InventoryMessagesTests, InventoryLookTests et InventoryBoxesMigrationTests si stockage concerné.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~InventoryMessagesTests|FullyQualifiedName~InventoryLookTests"
```

Commande proposée ; non exécutée ici.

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
