# Modifier les métiers et recettes

Traçage récolte, recette, atelier, transaction et expérience.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chemin d’exécution
WorkshopDispatch.TryHandleAsync distingue sélection de recette, quantité et préparation : ExchangeReadyRequest passe d’abord par CommissionHandler, TradeHandler et NpcBarterHandler avant WorkshopHandler.CraftAsync. CraftHandler.Match/TryResolveRecipe résolvent les recettes ; WorkshopHandler appelle JobExperience.CraftCoefficient puis CraftBatch.

## Où modifier
Vérifier ID de métier, skill et recette ; changer les données de recette si l’objectif est une recette particulière, le calcul JobExperience si ce sont tous les gains. Ne pas modifier le routeur d’échanges pour une règle de recette.

## Diagnostic et invariants
Tester quantité, ingrédients insuffisants, recette invalide et gain exact avec bonus. Vérifier consommation et production une seule fois, persistance après reconnexion et distinction entre craft solo/commission.

## Tests à exécuter
CraftExperienceTests, CraftQualityTests et WorkshopTests.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~CraftExperienceTests|FullyQualifiedName~CraftQualityTests|FullyQualifiedName~WorkshopTests"
```

Commande proposée ; non exécutée ici.

## Pinned sources
- [Jondo.Unity.Server/Network/WorkshopDispatch.cs:9](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/WorkshopDispatch.cs#L9)
- [Jondo.Unity.Server/Handlers/CraftHandler.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CraftHandler.cs#L43)
- [Jondo.Unity.Server/Handlers/CraftHandler.cs:64](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CraftHandler.cs#L64)
- [Jondo.Unity.Server/Handlers/WorkshopHandler.cs:376](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/WorkshopHandler.cs#L376)
- [Jondo.Unity.Server/Handlers/WorkshopHandler.cs:462](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/WorkshopHandler.cs#L462)
- [Jondo.Unity.Server/Managers/JobExperience.cs:106](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/JobExperience.cs#L106)
- [Jondo.Unity.Tests/Economy/CraftExperienceTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/CraftExperienceTests.cs#L1)
- [Jondo.Unity.Tests/Economy/CraftQualityTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/CraftQualityTests.cs#L1)
- [Jondo.Unity.Tests/Economy/WorkshopTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/WorkshopTests.cs#L1)
