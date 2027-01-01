# Protocole et compatibilité

Comprendre les profils protobuf et les changements de version client.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Profils
Les projets Connection et Game disposent de types stables et de projets Wire pour les schémas liés aux versions du client. Des mappings assurent les conversions ; les guides connection-protocol et game-protocol documentent les choix et la régénération.

Le profil Game par défaut est 3.6.10.10 et le profil Connection par défaut 3.6.10.11 selon protocol-targets.md.

## Sélection de profil
```bash
dotnet build Jondo.Unity.Server -p:JondoProtocolTarget=3.8.1.2
```
Cette commande est l’exemple officiel de profil bêta. Pour une autre version, vérifiez les profils dans le guide avant de compiler.

## Interpréter une capture
Les identifiants de messages peuvent être renommés d’un patch à l’autre. Ne transposez pas les opcodes historiques entre versions ; conservez la provenance, le profil et les preuves. Les tableaux de docs/opcodes.md et docs/protocol_fields.json sont présents dans le dépôt. Les messages individuels ne sont pas documentés exhaustivement ici.

## Pinned sources
- [docs/connection-protocol.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/connection-protocol.md#L1)
- [docs/game-protocol.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/game-protocol.md#L1)
- [docs/protocol-targets.md:21](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/protocol-targets.md#L21)
- [docs/README.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/README.md#L1)
