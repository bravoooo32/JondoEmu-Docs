# Action qui ne répond pas ou fonctionne uniquement sur une version

Une interaction échoue ou ne donne pas de réponse sur un client 3.6 ou 3.8, alors qu’elle fonctionne sur un autre profil.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Informations à relever
- Version complète du client et GameCodec.JondoVersion compilé, commit, message stable si connu, alias, UID, phase, raison de rejet et action reproductible. Retirer secrets et contenu utilisateur.
- Déterminer si la requête est décodée, dispatchée, modifie correctement l’état et renvoie un message lisible.
## Arbre de diagnostic — vérifier dans cet ordre
1. Vérifier docs/protocol-targets.md et GameCodec.JondoVersion : profil game par défaut 3.6.10.10, connexion par défaut 3.6.10.11 ; les profils 3.8 sélectionnent leurs propres schémas au build. Ne pas mélanger alias de versions.
2. Si rejet avant dispatch, suivre GameNodeProxy et RequestDiagnostics.Describe/Record : chercher packet.rejected, profile, alias, UID, reason. missing_mapping et missing_handler ne désignent pas la même couche ; consulter le catalogue des correspondances par version.
3. Si le message est mappé et le handler appelé, inspecter GameEntryDispatch.IsAllowed, la logique de jeu, l’état après traitement puis le writer/codec du message retour. Ne pas désactiver une interaction ou les autorisations uniquement pour éviter un échec d’un profil.
## Validation et invariants
- Comparer la même action dans chaque profil ciblé, vérifier le type stable, champs et UID/événement ; exécuter des tests de codec adaptés et une reproduction client.
- Ne pas déclarer la version 3.8 validée sur la seule base des 311 tests V3, qui portaient sur le profil par défaut.
## Précédent documenté
RequestDiagnosticsTests couvre les requêtes inconnues, l’alias, le profil et l’UID signé, et vérifie que le contenu utilisateur n’est pas journalisé.
## Outils de recherche pour l’IA
```bash
python impact.py RequestDiagnostics --depth 2
python impact.py GameNodeProxy --depth 2
python impact.py GameCodec --depth 2
python impact.py GameEntryDispatch --depth 2
```
## Tests candidats, non exécutés ici
- `RequestDiagnosticsTests` — `Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs:30`
- `RequestDiagnosticsTests` — `Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs:87`
- `CodecTests` — `Jondo.Unity.Protocol.Game.Tests/CodecTests.cs:79`
```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~RequestDiagnosticsTests"
dotnet test Jondo.Unity.Protocol.Game.Tests -c Release --filter "FullyQualifiedName~CodecTests"
```
## Guides associés
- [Déboguer un message réseau](debug-protocol.md)
- [Correspondances du protocole par version](protocol-maps.md)
- [Couverture et tests réellement exécutés](validation-v3.md)

## Pinned sources
- [docs/protocol-targets.md:24](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/protocol-targets.md#L24)
- [Jondo.Unity.Protocol.Game.Wire/GameCodec.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/GameCodec.cs#L19)
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:444](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L444)
- [Jondo.Unity.Server/Network/RequestDiagnostics.cs:13](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L13)
- [Jondo.Unity.Server/Network/RequestDiagnostics.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L32)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:2161](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L2161)
- [Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs:30](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs#L30)
- [Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs:87](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs#L87)
- [Jondo.Unity.Protocol.Game.Tests/CodecTests.cs:79](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Tests/CodecTests.cs#L79)
