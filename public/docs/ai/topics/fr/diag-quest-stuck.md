# Quête bloquée ou objectif non validé

Un objectif reste actif après une action, un combat ou un dialogue ; un journal ne se met pas à jour.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Informations à relever
- questId, stepId, objectiveId, action précise, personnage et état avant/après, interlocuteur ou monstre, client et commit.
- Comparer l’état serveur et le journal après retour à la carte puis reconnexion.
## Arbre de diagnostic — vérifier dans cet ordre
1. Pour une demande client, suivre PlayerActionDispatch vers QuestHandler.ObjectiveAsync : QuestClaims.ClientMayClaim refuse les objectifs que le serveur doit valider lui-même. Ne pas contourner ce refus.
2. Vérifier Quests et ses bindings/catalogue pour le type réel d’objectif (dialogue, combat, inventaire, etc.) puis le producteur serveur correspondant ; lire Quests.TickAsync et les règles du contenu. Distinguer action non déclenchée et action rejetée.
3. Si progression côté serveur correcte mais UI obsolète, inspecter QuestStateService.SendProgressAsync, PushAfterStepAsync et FlushProgressAsync. Le retour après combat peut différer des événements et dialogues ; ne pas forcer de double émission.
## Validation et invariants
- Reproduire l’objectif à partir d’un état initial valide, avec action incorrecte puis correcte ; vérifier une seule validation et l’état après reconnexion.
- Tester séparément le journal et le cas d’un objectif progressant pendant un combat ou au retour de carte.
## Précédent documenté
QuestStateFlowTests.Woodcutter_victory_credits_the_objective_without_redrawing_quest_ui_in_combat illustre la séparation entre progression et affichage.
## Outils de recherche pour l’IA
```bash
python impact.py ObjectiveAsync --depth 2
python impact.py QuestClaims --depth 2
python impact.py TickAsync --depth 2
python impact.py SendProgressAsync --depth 2
python impact.py FlushProgressAsync --depth 2
```
## Tests candidats, non exécutés ici
- `QuestStateFlowTests` — `Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs:181`
- `QuestStateTests` — `Jondo.Unity.Server.Tests/QuestStateTests.cs:33`
```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~QuestStateFlowTests"
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~QuestStateTests"
```
## Guides associés
- [Modifier ou réparer une quête](change-quest.md)
- [PNJ absent, invisible ou inaccessible](diag-npc-visibility.md)
- [Déboguer une fuite de contexte joueur](debug-session.md)

## Pinned sources
- [Jondo.Unity.Server/Network/PlayerActionDispatch.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L55)
- [Jondo.Unity.Server/Managers/Quests.cs:3370](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3370)
- [Jondo.Unity.Server/Handlers/QuestHandler.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L31)
- [Jondo.Unity.Server/Handlers/QuestHandler.cs:37](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L37)
- [Jondo.Unity.Server/Network/QuestStateService.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L38)
- [Jondo.Unity.Server/Network/QuestStateService.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L70)
- [Jondo.Unity.Server/Network/QuestStateService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L88)
- [Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs:181](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs#L181)
- [Jondo.Unity.Server.Tests/QuestStateTests.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/QuestStateTests.cs#L33)
