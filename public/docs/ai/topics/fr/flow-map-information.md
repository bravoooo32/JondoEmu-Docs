# Chargement de carte et visibilité

De la demande réseau à la carte, aux acteurs et aux hooks d’arrivée.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

Revue statique du commit épinglé, pas une trace runtime. Les références et alias sont vérifiés dans la source; ne pas mélanger les profils.

## Chaîne d’exécution

### 1. Distribution réseau
GameNodeProxy transmet au GameEntryService. Celui-ci privilégie la préparation de combat; une autre mapId est soit obsolète, soit une vue voisine autorisée, sinon fermeture. Pour la carte courante il termine la vue voisine et exige que la session soit debout sur la carte et que le personnage existe. Le backend applique UpdateMapMutationAsync avant le service.
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:597](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L597) — `or Game.MapInformationRequest or Game.FightPingsRequest`
- [Jondo.Unity.Server/Network/GameEntryService.cs:149](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryService.cs#L149) — `case MapInformationRequest map:`
- [Jondo.Unity.Server/Network/GameEntryBackend.cs:200](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryBackend.cs#L200) — `public async Task SendMapInformationAsync`
### 2. Construction de la carte
MapInformationService pousse le contexte de session, ferme les fenêtres, restaure le rêve, prépare anomalie, envoie les marqueurs avant les acteurs et le nombre de combats après. Snapshot collecte acteurs, sous-zone, obstacles, maisons, interactifs, états, combats et cas spécifique. LiveSource inclut le joueur, les autres joueurs du même scope, compagnons et acteurs visibles (dont monstres et PNJ).
- [Jondo.Unity.Server/Network/MapInformationService.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L42) — `internal async Task SendAsync(GameSession session, DbCharacter character)`
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:92](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L92) — `internal MapComplementaryInformationEvent Snapshot`
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:115](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L115) — `public IReadOnlyList<ActorPositionInformation> Actors`
### 3. Envoi au client
En mode normal, envoi du snapshot entier. Si DrawsNeighbours et plus d’un acteur, envoi du personnage puis lots asynchrones. Chaque lot relit Actors, vérifie génération, carte et présence; une erreur est journalisée et OwnActorsEnd est appelé en finally.
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L31) — `internal async Task SendAsync`
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L59) — `private async Task ShowTheRestAsync`
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L70) — `if (!StillSending(session, sending)`
### 4. Hooks d’arrivée
Après mobilier éventuel et AreaFightModifierUpdateEvent, flush de progression de quête, restauration des affichages, puis entrée de quête; si visibilité PNJ modifiée, RefreshActorsAsync renvoie acteurs et modificateur sans rejouer les hooks. Le combat d’entrée démarre après objectifs de carte, puis succès/conquête et autres restaurations.
- [Jondo.Unity.Server/Network/MapInformationService.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L63) — `await QuestStateService.FlushProgressAsync(session)`
- [Jondo.Unity.Server/Network/MapInformationService.cs:77](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L77) — `if (await backend.EnterQuestMapAsync`
- [Jondo.Unity.Server/Network/MapInformationService.cs:103](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L103) — `internal async Task RefreshActorsAsync`
- [Jondo.Unity.Server/Network/MapInformationService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L88) — `await backend.StartEntryFightAsync(session)`
## Données et stockage
- `session.MapId`, `MapManager.GetMapInfo`, `MapAudienceScope`, `Npcs.Of`
- Aucune table directement écrite par ce parcours principal; dépendances indirectes à examiner.
## Messages et profils
| Message | 3.6.10.10 | 3.8.1.2 | 3.8.2.5 |
| --- | --- | --- | --- |
| `MapInformationRequest` | [jrh](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1471) | [jro](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1520) | [jsq](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1475) |
| `ContextReadyRequest` | [kmv](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L3327) | [kok](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L3376) | [kpx](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L3331) |
| `MapComplementaryInformationEvent` | [jss](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1623) | [jti](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1672) | [jrj](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1627) |
| `GameRolePlayShowActorsEvent` | [jsn](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1603) | [jst](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1652) | [jsh](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1607) |
| `AreaFightModifierUpdateEvent` | [lva](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L5808) | [lwm](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L5731) | [lyh](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L5762) |
## Tests à lire (non exécutés en V5)
- [Jondo.Unity.Server.Tests/MapInformationServiceTests.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationServiceTests.cs#L19) — `Map_reply_preserves_all_hooks_and_furniture_placement_under_the_owners_existing_turn`
- [Jondo.Unity.Server.Tests/MapInformationServiceTests.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationServiceTests.cs#L43) — `Quest_arrival_that_changes_visible_npcs_replays_actors_once_after_quest_objectives`
- [Jondo.Unity.Server.Tests/MapInformationServiceTests.cs:124](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationServiceTests.cs#L124) — `Shared_service_keeps_two_owners_isolated_across_an_await`
## Risques de régression
Ne pas rejouer les hooks lors d’un simple refresh; respecter ordre des marqueurs et acteur propriétaire, frontières d’instances et annulation des lots.
## Limites
Ce parcours traite la réponse de carte courante; déplacement, téléportation et combat ne sont pas détaillés. Tables indirectes des sources d’acteurs non exhaustives.
## Pour approfondir
- [Génération et repeuplement des monstres](flow-monster-spawn.md)
- [debug-world](debug-world.md)
- [Progression et validation des quêtes](flow-quest-progress.md)
- [diag-npc-visibility](diag-npc-visibility.md)

## Pinned sources
