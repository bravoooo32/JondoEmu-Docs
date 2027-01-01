# Modifier le Kolizéum et les files

Inscription, unités, appariement et restauration de file.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chemin d’exécution
KoliseoHandler.EnrolPartyAsync expose l’inscription par groupe. KoliseoQueue.EnrolUnit, LeaveWithUnit, TryMatch, TryFill et Restore gèrent les candidats. RatingWindow/CanMeet sont les points de règle de rapprochement ; KoliseoRewards est un module distinct.

## Où modifier
Pour modifier les critères, lire CanMeet et RatingWindow puis les consommateurs TryMatch/TryFill. Pour récompenses, ne pas toucher à la file ; lire KoliseoRewards. Distinguer MatchmakingHandler (donjons) de la file Kolizéum.

## Diagnostic et invariants
Tester unités partielles, attente, fenêtre de rating, annulation et refus ; conserver les membres d’un groupe et éviter les doubles inscriptions. Tester restauration après échec d’une offre.

## Tests à exécuter
KoliseoEnrolTests, KoliseoFillTests, KoliseoOfferTests et KoliseoRewardsTests.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~KoliseoEnrolTests|FullyQualifiedName~KoliseoFillTests|FullyQualifiedName~KoliseoOfferTests|FullyQualifiedName~KoliseoRewardsTests"
```

Commande proposée ; non exécutée ici.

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
