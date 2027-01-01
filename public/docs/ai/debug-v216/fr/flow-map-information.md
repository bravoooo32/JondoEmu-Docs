# Chargement de carte et visibilité

**flow-map-information · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## But
De la demande réseau à la carte, aux acteurs et aux hooks d’arrivée.

## Diagnostic / chemin d’exécution
1. GameNodeProxy transmet au GameEntryService. Celui-ci privilégie la préparation de combat; une autre mapId est soit obsolète, soit une vue voisine autorisée, sinon fermeture. Pour la carte courante il termine la vue voisine et exige que la session soit debout sur la carte et que le personnage existe. Le backend applique UpdateMapMutationAsync avant le service.
   [GameNodeProxy.cs:597](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L597) · [GameEntryService.cs:149](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryService.cs#L149) · [GameEntryBackend.cs:200](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryBackend.cs#L200)
2. MapInformationService pousse le contexte de session, ferme les fenêtres, restaure le rêve, prépare anomalie, envoie les marqueurs avant les acteurs et le nombre de combats après. Snapshot collecte acteurs, sous-zone, obstacles, maisons, interactifs, états, combats et cas spécifique. LiveSource inclut le joueur, les autres joueurs du même scope, compagnons et acteurs visibles (dont monstres et PNJ).
   [MapInformationService.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L42) · [MapInformationMessages.cs:92](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L92) · [MapInformationMessages.cs:115](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L115)
3. En mode normal, envoi du snapshot entier. Si DrawsNeighbours et plus d’un acteur, envoi du personnage puis lots asynchrones. Chaque lot relit Actors, vérifie génération, carte et présence; une erreur est journalisée et OwnActorsEnd est appelé en finally.
   [MapInformationMessages.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L31) · [MapInformationMessages.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L59) · [MapInformationMessages.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L70)
4. Après mobilier éventuel et AreaFightModifierUpdateEvent, flush de progression de quête, restauration des affichages, puis entrée de quête; si visibilité PNJ modifiée, RefreshActorsAsync renvoie acteurs et modificateur sans rejouer les hooks. Le combat d’entrée démarre après objectifs de carte, puis succès/conquête et autres restaurations.
   [MapInformationService.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L63) · [MapInformationService.cs:77](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L77) · [MapInformationService.cs:103](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L103) · [MapInformationService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L88)

## Données et stockage
`session.MapId`, `MapManager.GetMapInfo`, `MapAudienceScope`, `Npcs.Of`, `MapInformationRequest`, `ContextReadyRequest`, `MapComplementaryInformationEvent`, `GameRolePlayShowActorsEvent`, `AreaFightModifierUpdateEvent`

## Tests candidats (non exécutés)
- [Jondo.Unity.Server.Tests/MapInformationServiceTests.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationServiceTests.cs#L19) — Map_reply_preserves_all_hooks_and_furniture_placement_under_the_owners_existing_turn
- [Jondo.Unity.Server.Tests/MapInformationServiceTests.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationServiceTests.cs#L43) — Quest_arrival_that_changes_visible_npcs_replays_actors_once_after_quest_objectives
- [Jondo.Unity.Server.Tests/MapInformationServiceTests.cs:124](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationServiceTests.cs#L124) — Shared_service_keeps_two_owners_isolated_across_an_await

## Limites / invariants
Ne pas rejouer les hooks lors d’un simple refresh; respecter ordre des marqueurs et acteur propriétaire, frontières d’instances et annulation des lots.
Ce parcours traite la réponse de carte courante; déplacement, téléportation et combat ne sont pas détaillés. Tables indirectes des sources d’acteurs non exhaustives.

## Graphe V215 : appels, appelants et impacts
[Graphe V215 : appels, appelants et impacts](../graph/flow-map-information.md) · [JSON](../graph/flow-map-information.json). 9 selected roots, 13/13 evidence positions mapped to a containing declaration. No runtime tests.

[Guide détaillé existant](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/fr/flow-map-information.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/fr/flow-map-information.md).

## Contrat de vérification
Ne pas supposer que le bug est causé par une référence. Ouvre le code du commit, vérifie les conditions et les données, puis propose une correction minimale et un test ciblé. Ne prétends pas avoir compilé ou exécuté sans résultat.
