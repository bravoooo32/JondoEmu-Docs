# Modifier élevage et montures

Requêtes d’enclos, simulation, clonage, extraction et accouplement.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chemin d’exécution
BreedingDispatch.TryHandleAsync distribue les requêtes d’enclos vers BreedingHandler : SimulateFuelAsync, ExtractAsync, CloneAsync, PreviewMatingAsync, BreedAsync. Mounts.Initialize charge les informations de monture ; Breeding et Mounts constituent des points de recherche distincts.

## Où modifier
Identifier la version protocolaire, données de monture, enclos et identifiants. Pour une modification de règle, tracer la simulation et l’action effective ; pour un affichage/décodage, commencer par le profil et dispatch.

## Diagnostic et invariants
Vérifier refus sur mauvais propriétaire/enclos, simulation sans mutation, coût et création effective, reconnexion. Tester la cohérence aperçu/action ; distinguer protocole 3.6 et moderne.

## Tests à exécuter
BreedingDispatchTests et BreedingRequestTests (projet Protocol.Game.Tests).

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~BreedingDispatchTests"
```

Commande proposée ; non exécutée ici.

## Pinned sources
- [Jondo.Unity.Server/Network/BreedingDispatch.cs:11](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/BreedingDispatch.cs#L11)
- [Jondo.Unity.Server/Network/BreedingDispatch.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/BreedingDispatch.cs#L33)
- [Jondo.Unity.Server/Handlers/BreedingHandler.cs:66](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/BreedingHandler.cs#L66)
- [Jondo.Unity.Server/Managers/Mounts.cs:54](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Mounts.cs#L54)
- [Jondo.Unity.Server/Managers/Breeding.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Breeding.cs#L1)
- [Jondo.Unity.Server.Tests/BreedingDispatchTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/BreedingDispatchTests.cs#L1)
- [Jondo.Unity.Protocol.Game.Tests/BreedingRequestTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Tests/BreedingRequestTests.cs#L1)
