# Modifier un succès et ses récompenses

Catalogue, déclencheur, progression, journal et demande de récompense.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chemin d’exécution
Achievements.Load puis LoadFrom chargent catalogue et état. AchievementWatcher.FightEnded reçoit la fin du combat ; PlayerActionDispatch distribue AchievementRewardRequest vers Achievements.ClaimAsync. AchievementStateService.SendListAsync/AnnounceAsync gèrent la présentation.

## Où modifier
Identifier achievementId et objectif/critère ; chercher le catalogue dans l’index JSON, puis le déclencheur effectif. Pour le paiement, lire ClaimAsync et ses appels avant de changer le calcul. Ne pas prendre l’annonce pour la preuve d’un versement.

## Diagnostic et invariants
Tester condition vraie/fausse, progression, réclamation répétée et reconnexion. Vérifier le journal et l’état persistant indépendamment.

## Tests à exécuter
AchievementEngineTests, AchievementObjectiveCriterionTests et AchievementStateTests (projet Server.Tests).

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~AchievementEngineTests|FullyQualifiedName~AchievementObjectiveCriterionTests"
```

Commande proposée ; non exécutée ici.

## Pinned sources
- [Jondo.Unity.Server/Managers/Achievements.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Achievements.cs#L63)
- [Jondo.Unity.Server/Managers/Achievements.cs:127](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Achievements.cs#L127)
- [Jondo.Unity.Server/Handlers/AchievementWatcher.cs:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/AchievementWatcher.cs#L23)
- [Jondo.Unity.Server/Network/PlayerActionDispatch.cs:49](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L49)
- [Jondo.Unity.Server/Network/AchievementStateService.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/AchievementStateService.cs#L19)
- [Jondo.Unity.Tests/Content/AchievementEngineTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Content/AchievementEngineTests.cs#L1)
- [Jondo.Unity.Tests/Content/AchievementObjectiveCriterionTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Content/AchievementObjectiveCriterionTests.cs#L1)
- [Jondo.Unity.Server.Tests/AchievementStateTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/AchievementStateTests.cs#L1)
