# Progression et validation des quêtes

De la demande ou de l’événement serveur à l’étape persistée et au journal.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

Revue statique du commit épinglé, pas une trace runtime. Les références et alias sont vérifiés dans la source; ne pas mélanger les profils.

## Chaîne d’exécution

### 1. Point d’entrée
Une validation client traverse PlayerActionDispatch et ObjectiveAsync: identifiants positifs, QuestClaims.ClientMayClaim exige un objectif connu dont le serveur ne surveille pas la réalisation. Les événements serveur (combat, collecte, arrivée, dialogue) ont leurs propres producteurs; par exemple OnGatheredAsync. Ne pas faire passer une victoire pour une simple demande client.
- [Jondo.Unity.Server/Network/PlayerActionDispatch.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L55) — `case QuestObjectiveValidationRequest claim:`
- [Jondo.Unity.Server/Handlers/QuestHandler.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L31) — `public static async Task ObjectiveAsync`
- [Jondo.Unity.World/Quests/QuestClaims.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Quests/QuestClaims.cs#L31) — `public static bool ClientMayClaim`
- [Jondo.Unity.Server/Managers/Quests.cs:2303](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L2303) — `public static async Task OnGatheredAsync`
### 2. Progression interne
TickAsync pousse session, exige Log, suit changements PNJ, appelle QuestLog.Tick. QuestLog refuse quête absente/terminée, étape inconnue, objectif non inclus ou déjà fait; compteur partiel si amount et Needed > 1, sinon ajoute objectif à Done. Si move.Nothing, aucun AfterMoveAsync.
- [Jondo.Unity.Server/Managers/Quests.cs:3370](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3370) — `public static async Task TickAsync`
- [Jondo.Unity.World/Quests/QuestProgress.cs:450](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Quests/QuestProgress.cs#L450) — `public QuestMove Tick(int questId`
- [Jondo.Unity.World/Quests/QuestProgress.cs:466](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Quests/QuestProgress.cs#L466) — `if (wanted == null || !run.IncludesObjective`
### 3. Sauvegarde et récompenses
AfterMoveAsync sauvegarde avant notification : Save sérialise QuestLog.Pack(run), StepId, Finished et date. SaveQuestProgress écrit CharacterQuests. Il distingue objectif isolé, fin d’étape et fin de quête; paie l’étape, met à jour marqueurs et journal, délie suivi et déclenche succès/alignement. TickAsync applique aussi règles order/beat (objets requis et donnés).
- [Jondo.Unity.Server/Managers/Quests.cs:3419](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3419) — `private static async Task AfterMoveAsync`
- [Jondo.Unity.Server/Managers/Quests.cs:3686](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3686) — `private static void Save(int questId, QuestRun run)`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5580](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5580) — `public static void SaveQuestProgress`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5589](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5589) — `INSERT INTO CharacterQuests (CharacterId, QuestId, StepId, Objectives, Completed, CompletedAt)`
### 4. Notifications
QuestStateService envoie progression immédiatement ou la met en file pendant retour de combat; une vraie action de tutoriel en combat peut être immédiate. PushAfterStepAsync diffère dialogues hors carte; flush au retour envoie événements puis dialogues, en vérifiant CharacterId. Reconnexion relit le journal persisté.
- [Jondo.Unity.Server/Network/QuestStateService.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L38) — `internal static Task SendProgressAsync`
- [Jondo.Unity.Server/Network/QuestStateService.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L70) — `internal static Task PushAfterStepAsync`
- [Jondo.Unity.Server/Network/QuestStateService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L88) — `internal static async Task FlushProgressAsync`
- [Jondo.Unity.Server/Network/MapInformationService.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L63) — `await QuestStateService.FlushProgressAsync(session)`
## Données et stockage
- `QuestBook`, `QuestBindings`, `QuestLog`, `content/quests/`
- `CharacterQuests`
## Messages et profils
| Message | 3.6.10.10 | 3.8.1.2 | 3.8.2.5 |
| --- | --- | --- | --- |
| `QuestObjectiveValidationRequest` | [idw](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L215) | [ieo](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L313) | [ied](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L266) |
| `QuestObjectiveValidatedEvent` | [ieb](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L10692) | [ifb](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L10335) | [ieb](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L10471) |
| `QuestStepValidatedEvent` | [idz](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L8754) | [iff](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L8422) | [iex](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L8560) |
| `QuestValidatedEvent` | [ied](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L8766) | [ifi](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L8434) | [idq](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L8572) |
| `QuestsEvent` | [idr](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L6680) | [ifs](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L6407) | [idx](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L6545) |
| `NpcsMapQuestStatusUpdateEvent` | [iom](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L6854) | [ipb](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L6581) | [ipm](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L6719) |
## Tests à lire (non exécutés en V5)
- [Jondo.Unity.Tests/Quests/QuestClaimsTests.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestClaimsTests.cs#L33) — `An_objective_the_server_works_out_is_not_taken_on_the_clients_word`
- [Jondo.Unity.Tests/Quests/QuestClaimsTests.cs:69](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestClaimsTests.cs#L69) — `An_objective_the_catalogue_does_not_know_is_not_claimed`
- [Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs:181](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs#L181) — `Woodcutter_victory_credits_the_objective_without_redrawing_quest_ui_in_combat`
## Risques de régression
Ne pas désactiver ClaimGuard; vérifier objectif, étape, producteur, récompense et réémission après retour. Tester doublon et reconnexion; ne pas faire avancer quête avant tirage conditionné.
## Limites
Ce parcours ne détaille pas chaque type de binding ni toutes récompenses; hooks de contenu spécialisés à vérifier.
## Pour approfondir
- [diag-quest-stuck](diag-quest-stuck.md)
- [change-quest](change-quest.md)
- [Butin et récompenses de combat](flow-fight-rewards.md)
- [Chargement de carte et visibilité](flow-map-information.md)

## Pinned sources
