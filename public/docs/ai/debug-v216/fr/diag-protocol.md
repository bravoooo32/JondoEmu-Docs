# Action qui ne répond pas ou fonctionne uniquement sur une version

**diag-protocol · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## But
Une interaction échoue ou ne donne pas de réponse sur un client 3.6 ou 3.8, alors qu’elle fonctionne sur un autre profil.

## À recueillir
- Version complète du client et GameCodec.JondoVersion compilé, commit, message stable si connu, alias, UID, phase, raison de rejet et action reproductible. Retirer secrets et contenu utilisateur.
- Déterminer si la requête est décodée, dispatchée, modifie correctement l’état et renvoie un message lisible.

## Diagnostic / chemin d’exécution
1. Vérifier docs/protocol-targets.md et GameCodec.JondoVersion : profil game par défaut 3.6.10.10, connexion par défaut 3.6.10.11 ; les profils 3.8 sélectionnent leurs propres schémas au build. Ne pas mélanger alias de versions.
2. Si rejet avant dispatch, suivre GameNodeProxy et RequestDiagnostics.Describe/Record : chercher packet.rejected, profile, alias, UID, reason. missing_mapping et missing_handler ne désignent pas la même couche ; consulter le catalogue des correspondances par version.
3. Si le message est mappé et le handler appelé, inspecter GameEntryDispatch.IsAllowed, la logique de jeu, l’état après traitement puis le writer/codec du message retour. Ne pas désactiver une interaction ou les autorisations uniquement pour éviter un échec d’un profil.

## Preuves du code source
- [docs/protocol-targets.md:24](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/protocol-targets.md#L24) — 3.6.10.10
- [Jondo.Unity.Protocol.Game.Wire/GameCodec.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/GameCodec.cs#L19) — 3.6.10.10
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:444](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L444) — RequestDiagnostics.Describe
- [Jondo.Unity.Server/Network/RequestDiagnostics.cs:13](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L13) — Describe
- [Jondo.Unity.Server/Network/RequestDiagnostics.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L32) — Record
- [Jondo.Unity.Server/Handlers/FightHandler.cs:2161](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L2161) — GameEntryDispatch.IsAllowed

## Données et stockage
—


## Tests candidats (non exécutés)
- [Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs:30](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs#L30) — Unmapped_requests
- [Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs:87](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs#L87) — Typed_request_metadata
- [Jondo.Unity.Protocol.Game.Tests/CodecTests.cs:79](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Tests/CodecTests.cs#L79) — Bad_frames_unknown

## Limites / invariants
- Comparer la même action dans chaque profil ciblé, vérifier le type stable, champs et UID/événement ; exécuter des tests de codec adaptés et une reproduction client.
- Ne pas déclarer la version 3.8 validée sur la seule base des 311 tests V3, qui portaient sur le profil par défaut.
RequestDiagnosticsTests couvre les requêtes inconnues, l’alias, le profil et l’UID signé, et vérifie que le contenu utilisateur n’est pas journalisé.

## Graphe V215 : appels, appelants et impacts
[Graphe V215 : appels, appelants et impacts](../graph/diag-protocol.md) · [JSON](../graph/diag-protocol.json). 5 selected roots, 5/6 evidence positions mapped to a containing declaration. No runtime tests.

[Guide détaillé existant](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/fr/diag-protocol.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/fr/diag-protocol.md).

## Contrat de vérification
Ne pas supposer que le bug est causé par une référence. Ouvre le code du commit, vérifie les conditions et les données, puis propose une correction minimale et un test ciblé. Ne prétends pas avoir compilé ou exécuté sans résultat.
