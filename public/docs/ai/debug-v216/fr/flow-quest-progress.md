# Progression et validation des quêtes

**flow-quest-progress · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## But
De la demande ou de l’événement serveur à l’étape persistée et au journal.

## Diagnostic / chemin d’exécution
1. Une validation client traverse PlayerActionDispatch et ObjectiveAsync: identifiants positifs, QuestClaims.ClientMayClaim exige un objectif connu dont le serveur ne surveille pas la réalisation. Les événements serveur (combat, collecte, arrivée, dialogue) ont leurs propres producteurs; par exemple OnGatheredAsync. Ne pas faire passer une victoire pour une simple demande client.
   [PlayerActionDispatch.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L55) · [QuestHandler.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L31) · [QuestClaims.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Quests/QuestClaims.cs#L31) · [Quests.cs:2303](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L2303)
2. TickAsync pousse session, exige Log, suit changements PNJ, appelle QuestLog.Tick. QuestLog refuse quête absente/terminée, étape inconnue, objectif non inclus ou déjà fait; compteur partiel si amount et Needed > 1, sinon ajoute objectif à Done. Si move.Nothing, aucun AfterMoveAsync.
   [Quests.cs:3370](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3370) · [QuestProgress.cs:450](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Quests/QuestProgress.cs#L450) · [QuestProgress.cs:466](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Quests/QuestProgress.cs#L466)
3. AfterMoveAsync sauvegarde avant notification : Save sérialise QuestLog.Pack(run), StepId, Finished et date. SaveQuestProgress écrit CharacterQuests. Il distingue objectif isolé, fin d’étape et fin de quête; paie l’étape, met à jour marqueurs et journal, délie suivi et déclenche succès/alignement. TickAsync applique aussi règles order/beat (objets requis et donnés).
   [Quests.cs:3419](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3419) · [Quests.cs:3686](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3686) · [DatabaseManager.cs:5580](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5580) · [DatabaseManager.cs:5589](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5589)
4. QuestStateService envoie progression immédiatement ou la met en file pendant retour de combat; une vraie action de tutoriel en combat peut être immédiate. PushAfterStepAsync diffère dialogues hors carte; flush au retour envoie événements puis dialogues, en vérifiant CharacterId. Reconnexion relit le journal persisté.
   [QuestStateService.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L38) · [QuestStateService.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L70) · [QuestStateService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L88) · [MapInformationService.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L63)

## Données et stockage
`CharacterQuests`, `QuestBook`, `QuestBindings`, `QuestLog`, `content/quests/`, `QuestObjectiveValidationRequest`, `QuestObjectiveValidatedEvent`, `QuestStepValidatedEvent`, `QuestValidatedEvent`, `QuestsEvent`, `NpcsMapQuestStatusUpdateEvent`

SQL V217: [CharacterQuests](../../sql-v217/tables/characterquests.md)


## Tests candidats (non exécutés)
- [Jondo.Unity.Tests/Quests/QuestClaimsTests.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestClaimsTests.cs#L33) — An_objective_the_server_works_out_is_not_taken_on_the_clients_word
- [Jondo.Unity.Tests/Quests/QuestClaimsTests.cs:69](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestClaimsTests.cs#L69) — An_objective_the_catalogue_does_not_know_is_not_claimed
- [Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs:181](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs#L181) — Woodcutter_victory_credits_the_objective_without_redrawing_quest_ui_in_combat

## Limites / invariants
Ne pas désactiver ClaimGuard; vérifier objectif, étape, producteur, récompense et réémission après retour. Tester doublon et reconnexion; ne pas faire avancer quête avant tirage conditionné.
Ce parcours ne détaille pas chaque type de binding ni toutes récompenses; hooks de contenu spécialisés à vérifier.

## Graphe V215 : appels, appelants et impacts
[Graphe V215 : appels, appelants et impacts](../graph/flow-quest-progress.md) · [JSON](../graph/flow-quest-progress.json). 13 selected roots, 15/15 evidence positions mapped to a containing declaration. No runtime tests.

[Guide détaillé existant](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/fr/flow-quest-progress.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/fr/flow-quest-progress.md).

## Contrat de vérification
Ne pas supposer que le bug est causé par une référence. Ouvre le code du commit, vérifie les conditions et les données, puis propose une correction minimale et un test ciblé. Ne prétends pas avoir compilé ou exécuté sans résultat.
