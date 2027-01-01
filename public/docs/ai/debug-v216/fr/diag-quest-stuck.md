# Quête bloquée ou objectif non validé

**diag-quest-stuck · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## But
Un objectif reste actif après une action, un combat ou un dialogue ; un journal ne se met pas à jour.

## À recueillir
- questId, stepId, objectiveId, action précise, personnage et état avant/après, interlocuteur ou monstre, client et commit.
- Comparer l’état serveur et le journal après retour à la carte puis reconnexion.

## Diagnostic / chemin d’exécution
1. Pour une demande client, suivre PlayerActionDispatch vers QuestHandler.ObjectiveAsync : QuestClaims.ClientMayClaim refuse les objectifs que le serveur doit valider lui-même. Ne pas contourner ce refus.
2. Vérifier Quests et ses bindings/catalogue pour le type réel d’objectif (dialogue, combat, inventaire, etc.) puis le producteur serveur correspondant ; lire Quests.TickAsync et les règles du contenu. Distinguer action non déclenchée et action rejetée.
3. Si progression côté serveur correcte mais UI obsolète, inspecter QuestStateService.SendProgressAsync, PushAfterStepAsync et FlushProgressAsync. Le retour après combat peut différer des événements et dialogues ; ne pas forcer de double émission.

## Preuves du code source
- [Jondo.Unity.Server/Network/PlayerActionDispatch.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L55) — QuestObjectiveValidationRequest
- [Jondo.Unity.Server/Managers/Quests.cs:3370](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3370) — TickAsync
- [Jondo.Unity.Server/Handlers/QuestHandler.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L31) — ObjectiveAsync
- [Jondo.Unity.Server/Handlers/QuestHandler.cs:37](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L37) — ClientMayClaim
- [Jondo.Unity.Server/Network/QuestStateService.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L38) — SendProgressAsync
- [Jondo.Unity.Server/Network/QuestStateService.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L70) — PushAfterStepAsync
- [Jondo.Unity.Server/Network/QuestStateService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L88) — FlushProgressAsync

## Données et stockage
—

SQL V217: [CharacterQuests](../../sql-v217/tables/characterquests.md)


## Tests candidats (non exécutés)
- [Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs:181](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs#L181) — Woodcutter_victory
- [Jondo.Unity.Server.Tests/QuestStateTests.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/QuestStateTests.cs#L33) — Journal_precedes

## Limites / invariants
- Reproduire l’objectif à partir d’un état initial valide, avec action incorrecte puis correcte ; vérifier une seule validation et l’état après reconnexion.
- Tester séparément le journal et le cas d’un objectif progressant pendant un combat ou au retour de carte.
QuestStateFlowTests.Woodcutter_victory_credits_the_objective_without_redrawing_quest_ui_in_combat illustre la séparation entre progression et affichage.

## Graphe V215 : appels, appelants et impacts
[Graphe V215 : appels, appelants et impacts](../graph/diag-quest-stuck.md) · [JSON](../graph/diag-quest-stuck.json). 6 selected roots, 7/7 evidence positions mapped to a containing declaration. No runtime tests.

[Guide détaillé existant](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/fr/diag-quest-stuck.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/fr/diag-quest-stuck.md).

## Contrat de vérification
Ne pas supposer que le bug est causé par une référence. Ouvre le code du commit, vérifie les conditions et les données, puis propose une correction minimale et un test ciblé. Ne prétends pas avoir compilé ou exécuté sans résultat.
