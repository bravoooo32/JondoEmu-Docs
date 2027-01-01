# Modifier ou réparer une quête

Du catalogue et de l’objectif à la progression, au journal et aux marqueurs.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chemin d’exécution
PlayerActionDispatch reçoit QuestObjectiveValidationRequest et appelle QuestHandler.ObjectiveAsync. Quests charge le catalogue et les progressions (Load/LoadFrom), traite les réponses et dialogues (OnReplyAsync/OnTalkingToAsync). QuestStateService synchronise le journal et les marqueurs.

## Où modifier
Pour du contenu, retrouver l’identifiant quête/étape/objectif dans le catalogue et les tests de contenu ; pour une règle générique, lire Quests et QuestHandler. Pour un problème purement visuel, inspecter QuestStateService et QuestMessages avant la persistance.

## Diagnostic et invariants
Reproduire avec un personnage au bon état initial. Tester validation invalide, progression, reconnexion et journal. QuestStateService diffère certains événements pendant un combat : examiner SendProgressAsync/FlushProgressAsync avant de forcer une émission.

## Tests à exécuter
QuestStateTests et les tests de contenu de la quête dans Jondo.Unity.Tests/Content. Pour contrats protocolaires : QuestStateContractTests.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~QuestStateTests"
```

Commande proposée ; non exécutée ici.

## Pinned sources
- [Jondo.Unity.Server/Network/PlayerActionDispatch.cs:52](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L52)
- [Jondo.Unity.Server/Handlers/QuestHandler.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L31)
- [Jondo.Unity.Server/Managers/Quests.cs:125](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L125)
- [Jondo.Unity.Server/Managers/Quests.cs:205](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L205)
- [Jondo.Unity.Server/Managers/Quests.cs:282](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L282)
- [Jondo.Unity.Server/Network/QuestStateService.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L38)
- [Jondo.Unity.Server/Network/QuestStateService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L88)
- [Jondo.Unity.Server.Tests/QuestStateTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/QuestStateTests.cs#L1)
