# Correspondances du protocole par version

Alias filaires et noms stables explicitement déclarés pour chaque profil.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Rechercher un message
Les correspondances proviennent des fichiers Mappings et Profiles du dépôt, pas de l’observation du trafic. Filtrez par profil pour éviter de confondre alias 3.6 et 3.8. Les noms stables peuvent avoir plusieurs alias ; les champs et oneofs doivent être vérifiés au fichier source.

See structured index: index/protocol-mappings.jsonl

## Diagnostic
Chercher d’abord le nom stable, sélectionner le profil client, puis remonter au dispatch dans les références C#. Dans le pack : `python impact.py ObjectUseRequest --kind message`.

## Pinned sources
- [docs/protocol-targets.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/protocol-targets.md#L1)
- [Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json:6](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L6)
- [Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json:6](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L6)
