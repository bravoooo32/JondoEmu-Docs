# Modifier le transport et les zaaps

Découverte, coût, version du jeu et restrictions de zone.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chemin d’exécution
ZaapTravelHandler.ClosedToLevel teste les restrictions de niveau ; FareOf applique la gratuité selon GameVersion, SaveAsync/OpenAsync gèrent accès. ZaapDiscoveries.KnownMaps/Discover utilisent le stockage de découvertes.

## Où modifier
Pour le prix, suivre FareOf puis le calcul et débit effectifs ; pour accès/découverte, examiner KnownMaps/Discover et les conditions du handler. Ne pas supprimer la vérification d’accès pour appliquer un prix gratuit.

## Diagnostic et invariants
Tester version à transport gratuit et payant, carte non connue, niveau insuffisant, fonds insuffisants, déplacement valide et réouverture après reconnexion.

## Tests à exécuter
ZaapCostQueryTests, ZaapDiscoveryTests, ZaapFareTests et NativeZaapTests (Server.Tests).

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~ZaapCostQueryTests|FullyQualifiedName~ZaapDiscoveryTests|FullyQualifiedName~ZaapFareTests"
```

Commande proposée ; non exécutée ici.

## Pinned sources
- [Jondo.Unity.Server/Handlers/ZaapTravelHandler.cs:67](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/ZaapTravelHandler.cs#L67)
- [Jondo.Unity.Server/Handlers/ZaapTravelHandler.cs:79](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/ZaapTravelHandler.cs#L79)
- [Jondo.Unity.Server/Handlers/ZaapTravelHandler.cs:85](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/ZaapTravelHandler.cs#L85)
- [Jondo.Unity.Server/Managers/ZaapDiscoveries.cs:24](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ZaapDiscoveries.cs#L24)
- [Jondo.Unity.Server/Managers/ZaapDiscoveries.cs:60](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ZaapDiscoveries.cs#L60)
- [Jondo.Unity.Tests/Movement/ZaapCostQueryTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Movement/ZaapCostQueryTests.cs#L1)
- [Jondo.Unity.Tests/Movement/ZaapDiscoveryTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Movement/ZaapDiscoveryTests.cs#L1)
- [Jondo.Unity.Tests/Movement/ZaapFareTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Movement/ZaapFareTests.cs#L1)
- [Jondo.Unity.Server.Tests/NativeZaapTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/NativeZaapTests.cs#L1)
