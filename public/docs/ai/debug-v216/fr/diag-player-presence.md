# Personnage invisible ou fantôme après changement de carte

**diag-player-presence · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## But
Un autre joueur ne voit pas le personnage, le voit encore sur l’ancienne carte ou des instances se mélangent.

## À recueillir
- Cartes/instances avant et après, IDs de personnages non sensibles, état de combat/spectateur, profils et séquence de déplacement ; deux clients minimum.
- Établir quel client voit qui, avant le déplacement, à l’arrivée et après actualisation.

## Diagnostic / chemin d’exécution
1. Contrôler l’état de session et la carte capturée avant mutation. MapPresenceService.TravelAsync enlève l’acteur de l’ancienne instance si différente, puis appelle AnnounceAsync pour la nouvelle. Vérifier destinataires, même instance et exclusion du joueur en mouvement.
2. Si le déplacement est correct mais le joueur manque au chargement, inspecter MapInformationService.SendAsync/RefreshActorsAsync et la liste OtherPlayers de MapInformationMessages ; comparer le snapshot avec les événements incrémentaux.
3. Si une autre instance ou un joueur en combat apparaît, contrôler GameMapAudience/SessionRegistry plutôt que d’élargir la diffusion globale. Si la liste serveur est correcte, vérifier le codec du client.

## Preuves du code source
- [Jondo.Unity.Server/Network/MapPresenceService.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapPresenceService.cs#L20) — AnnounceAsync
- [Jondo.Unity.Server/Network/MapPresenceService.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapPresenceService.cs#L39) — TravelAsync
- [Jondo.Unity.Server/Network/MapPresenceService.cs:45](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapPresenceService.cs#L45) — RemoveAsync
- [Jondo.Unity.Server/Network/MapInformationService.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L42) — SendAsync
- [Jondo.Unity.Server/Network/MapInformationService.cs:103](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L103) — RefreshActorsAsync
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:121](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L121) — OtherPlayers

## Données et stockage
—

SQL V217: [Characters](../../sql-v217/tables/characters.md)


## Tests candidats (non exécutés)
- [Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:14](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs#L14) — Travel_notifies
- [Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:145](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs#L145) — Map_snapshot_excludes
- [Jondo.Unity.Tests/World/TypedMapSnapshotTests.cs:14](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/TypedMapSnapshotTests.cs#L14) — Changing_bag_owner

## Limites / invariants
- Deux clients sur même carte, autre carte et autre instance ; confirmer retrait ancien, apparition nouvelle et absence de doublons.
- Préserver l’isolation des combattants, spectateurs et instances privées, y compris si un destinataire échoue.
TypedMapSnapshotTests couvre les propriétaires de havre-sac différents ; MapPresenceServiceTests vérifie le retrait puis l’annonce avec l’ancienne audience capturée.

## Graphe V215 : appels, appelants et impacts
[Graphe V215 : appels, appelants et impacts](../graph/diag-player-presence.md) · [JSON](../graph/diag-player-presence.json). 5 selected roots, 6/6 evidence positions mapped to a containing declaration. No runtime tests.

[Guide détaillé existant](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/fr/diag-player-presence.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/fr/diag-player-presence.md).

## Contrat de vérification
Ne pas supposer que le bug est causé par une référence. Ouvre le code du commit, vérifie les conditions et les données, puis propose une correction minimale et un test ciblé. Ne prétends pas avoir compilé ou exécuté sans résultat.
