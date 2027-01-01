# Déboguer déplacement et interactions

Distinguer déplacement libre, combat, changement de carte et interactif.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chemin d’exécution
MovementDispatch.TryHandleAsync reconnaît les entrées de mouvement et vérifie session authentifiée, personnage et monde. Il fige le contexte combat/hors combat ; en combat, FightHandler.HandleMovementAsync, sinon WorldMoveHandler. Les interactifs passent par InteractiveActionHandler.UseAsync ; InteractiveUseMessages construit les événements de début/fin.

## Où modifier
Pour un changement de carte examiner le dispatch et WorldMoveHandler avant la présence/carte chez le client. Pour un élément interactif relever mapId, elementId et skill ; inspecter InteractiveActionHandler et vérifier données et conditions. Pour un problème d’affichage, MapInformationService/MapPresenceService sont des points de recherche.

## Diagnostic et invariants
Reproduire déplacement simple, annulation, confirmation, passage de carte et transition vers combat. Éviter de traiter deux fois la même requête lorsqu’un hook déclenche un combat à l’arrivée. Pour un interactif vérifier libération et visibilité aux autres joueurs.

## Tests à exécuter
MovementDispatchTests, InteractiveUseDispatchTests, MapInformationServiceTests et MapPresenceServiceTests.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~MovementDispatchTests|FullyQualifiedName~InteractiveUseDispatchTests|FullyQualifiedName~MapPresenceServiceTests"
```

Commande proposée ; non exécutée ici.

## Pinned sources
- [Jondo.Unity.Server/Network/MovementDispatch.cs:10](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MovementDispatch.cs#L10)
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:684](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L684)
- [Jondo.Unity.Server/Handlers/InteractiveActionHandler.cs:41](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/InteractiveActionHandler.cs#L41)
- [Jondo.Unity.Server/Network/InteractiveUseMessages.cs:8](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/InteractiveUseMessages.cs#L8)
- [Jondo.Unity.Server/Network/MapPresenceService.cs:16](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapPresenceService.cs#L16)
- [Jondo.Unity.Server/Network/MapInformationService.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L1)
- [Jondo.Unity.Server.Tests/MovementDispatchTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MovementDispatchTests.cs#L1)
- [Jondo.Unity.Server.Tests/InteractiveUseDispatchTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/InteractiveUseDispatchTests.cs#L1)
- [Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs#L1)
