# Personnage invisible ou fantôme après changement de carte

Un autre joueur ne voit pas le personnage, le voit encore sur l’ancienne carte ou des instances se mélangent.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Informations à relever
- Cartes/instances avant et après, IDs de personnages non sensibles, état de combat/spectateur, profils et séquence de déplacement ; deux clients minimum.
- Établir quel client voit qui, avant le déplacement, à l’arrivée et après actualisation.
## Arbre de diagnostic — vérifier dans cet ordre
1. Contrôler l’état de session et la carte capturée avant mutation. MapPresenceService.TravelAsync enlève l’acteur de l’ancienne instance si différente, puis appelle AnnounceAsync pour la nouvelle. Vérifier destinataires, même instance et exclusion du joueur en mouvement.
2. Si le déplacement est correct mais le joueur manque au chargement, inspecter MapInformationService.SendAsync/RefreshActorsAsync et la liste OtherPlayers de MapInformationMessages ; comparer le snapshot avec les événements incrémentaux.
3. Si une autre instance ou un joueur en combat apparaît, contrôler GameMapAudience/SessionRegistry plutôt que d’élargir la diffusion globale. Si la liste serveur est correcte, vérifier le codec du client.
## Validation et invariants
- Deux clients sur même carte, autre carte et autre instance ; confirmer retrait ancien, apparition nouvelle et absence de doublons.
- Préserver l’isolation des combattants, spectateurs et instances privées, y compris si un destinataire échoue.
## Précédent documenté
TypedMapSnapshotTests couvre les propriétaires de havre-sac différents ; MapPresenceServiceTests vérifie le retrait puis l’annonce avec l’ancienne audience capturée.
## Outils de recherche pour l’IA
```bash
python impact.py TravelAsync --depth 2
python impact.py AnnounceAsync --depth 2
python impact.py RefreshActorsAsync --depth 2
python impact.py GameMapAudience --depth 2
python impact.py SessionRegistry --depth 2
```
## Tests candidats, non exécutés ici
- `MapPresenceServiceTests` — `Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:14`
- `MapPresenceServiceTests` — `Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:145`
- `TypedMapSnapshotTests` — `Jondo.Unity.Tests/World/TypedMapSnapshotTests.cs:14`
```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~MapPresenceServiceTests"
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~TypedMapSnapshotTests"
```
## Guides associés
- [Déboguer déplacement et interactions](debug-world.md)
- [Déboguer une fuite de contexte joueur](debug-session.md)
- [Action qui ne répond pas ou fonctionne uniquement sur une version](diag-protocol.md)

## Pinned sources
- [Jondo.Unity.Server/Network/MapPresenceService.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapPresenceService.cs#L20)
- [Jondo.Unity.Server/Network/MapPresenceService.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapPresenceService.cs#L39)
- [Jondo.Unity.Server/Network/MapPresenceService.cs:45](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapPresenceService.cs#L45)
- [Jondo.Unity.Server/Network/MapInformationService.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L42)
- [Jondo.Unity.Server/Network/MapInformationService.cs:103](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L103)
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:121](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L121)
- [Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:14](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs#L14)
- [Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:145](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs#L145)
- [Jondo.Unity.Tests/World/TypedMapSnapshotTests.cs:14](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/TypedMapSnapshotTests.cs#L14)
