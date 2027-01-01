# Cambiar colas del Koliseo

Inscripción, unidades, emparejamiento y restauración.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Ruta de ejecución
KoliseoHandler.EnrolPartyAsync inscribe grupos. KoliseoQueue.EnrolUnit, LeaveWithUnit, TryMatch, TryFill y Restore gestionan candidatos. RatingWindow/CanMeet son reglas; KoliseoRewards es separado.

## Dónde modificar
Para criterios leer CanMeet/RatingWindow y TryMatch/TryFill. Para premios consultar KoliseoRewards. Distinguir MatchmakingHandler de mazmorras y cola arena.

## Diagnóstico e invariantes
Probar unidades parciales, espera, ventana rating, cancelación/rechazo; preservar grupos y evitar inscritos duplicados. Restauración tras oferta fallida.

## Pruebas a ejecutar
KoliseoEnrolTests, KoliseoFillTests, KoliseoOfferTests y KoliseoRewardsTests.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~KoliseoEnrolTests|FullyQualifiedName~KoliseoFillTests|FullyQualifiedName~KoliseoOfferTests|FullyQualifiedName~KoliseoRewardsTests"
```

Comando propuesto; no ejecutado aquí.

## Pinned sources
- [Jondo.Unity.Server/Handlers/KoliseoHandler.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/KoliseoHandler.cs#L31)
- [Jondo.Unity.Server/Managers/KoliseoQueue.cs:106](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoQueue.cs#L106)
- [Jondo.Unity.Server/Managers/KoliseoQueue.cs:157](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoQueue.cs#L157)
- [Jondo.Unity.Server/Managers/KoliseoQueue.cs:238](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoQueue.cs#L238)
- [Jondo.Unity.Server/Managers/KoliseoQueue.cs:277](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoQueue.cs#L277)
- [Jondo.Unity.Server/Managers/KoliseoQueue.cs:301](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoQueue.cs#L301)
- [Jondo.Unity.Tests/Network/KoliseoEnrolTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Network/KoliseoEnrolTests.cs#L1)
- [Jondo.Unity.Tests/Network/KoliseoFillTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Network/KoliseoFillTests.cs#L1)
- [Jondo.Unity.Tests/Network/KoliseoOfferTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Network/KoliseoOfferTests.cs#L1)
- [Jondo.Unity.Tests/Combat/KoliseoRewardsTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/KoliseoRewardsTests.cs#L1)
