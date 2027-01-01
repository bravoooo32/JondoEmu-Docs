# Modifier un donjon ou son accès

Contenu, admission, clé, progression sauvegardée et sortie.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chemin d’exécution
DungeonHandler.EnterNewRunAsync suit la nouvelle entrée ; EnterByMatchAsync et EnterByItemAsync sont des chemins distincts. DungeonProgress.SavedRoom et SetHubWin gèrent l’état de progression. DungeonAdmission isole notamment une admission et ses débits ; LeaveAsync gère la sortie.

## Où modifier
Identifier dungeonId, carte d’entrée/salle, NPC/réponse et clé. Pour une salle, examiner les données du catalogue et DungeonManager ; pour refus/clé, DungeonHandler et DungeonAdmission. Ne pas modifier un autre mode d’entrée sans preuve.

## Diagnostic et invariants
Reproduire entrée sans clé, avec clé, reprise, groupe et sortie ; vérifier clé non débitée deux fois, progression sauvegardée et retour carte. Tester également une déconnexion.

## Tests à exécuter
DungeonBossRoomTests (Server.Tests), DungeonDataTests et DungeonPlacementTests.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~DungeonDataTests|FullyQualifiedName~DungeonPlacementTests"
```

Commande proposée ; non exécutée ici.

## Pinned sources
- [Jondo.Unity.Server/Handlers/DungeonHandler.cs:258](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonHandler.cs#L258)
- [Jondo.Unity.Server/Handlers/DungeonHandler.cs:436](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonHandler.cs#L436)
- [Jondo.Unity.Server/Handlers/DungeonHandler.cs:474](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonHandler.cs#L474)
- [Jondo.Unity.Server/Handlers/DungeonHandler.cs:604](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonHandler.cs#L604)
- [Jondo.Unity.Server/Managers/DungeonProgress.cs:54](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonProgress.cs#L54)
- [Jondo.Unity.Server/Managers/DungeonProgress.cs:83](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonProgress.cs#L83)
- [Jondo.Unity.Server/Handlers/DungeonAdmission.cs:149](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonAdmission.cs#L149)
- [Jondo.Unity.Tests/Content/DungeonDataTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Content/DungeonDataTests.cs#L1)
- [Jondo.Unity.Tests/Combat/DungeonPlacementTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/DungeonPlacementTests.cs#L1)
- [Jondo.Unity.Server.Tests/DungeonBossRoomTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/DungeonBossRoomTests.cs#L1)
