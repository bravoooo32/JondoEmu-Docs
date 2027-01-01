# Modifier les guildes et droits

Fonctions de membre, rang, autorisation et écho client.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chemin d’exécution
GuildHandler.CreateAsync reçoit GuildCreationValidRequest ; GuildStore conserve les modèles et les droits en bytes, GuildRankRights.Decode interprète les droits. Les dispatchers réseau et les tests GuildDispatchTests/GuildRankTests complètent le chemin.

## Où modifier
Identifier l’action précise (inviter, rang, coffre, hall) et les contrôles de permission associés. Modifier le service métier réel et le modèle de droit si nécessaire ; ne pas contourner Decode ni les vérifications de rôle par une simple réponse réseau.

## Diagnostic et invariants
Tester propriétaire, membre autorisé, membre refusé, non-membre et actualisation des autres joueurs. Vérifier que la persistance conserve les droits après redémarrage.

## Tests à exécuter
GuildDispatchTests, GuildRankTests, GuildStateTests, AllianceRankTests si alliance concernée.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~GuildDispatchTests|FullyQualifiedName~GuildRankTests|FullyQualifiedName~GuildStateTests"
```

Commande proposée ; non exécutée ici.

## Pinned sources
- [Jondo.Unity.Server/Handlers/GuildHandler.cs:72](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L72)
- [Jondo.Unity.Server/Managers/GuildStore.cs:73](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L73)
- [Jondo.Unity.Server/Managers/GuildRankRights.cs:12](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRankRights.cs#L12)
- [Jondo.Unity.Server.Tests/GuildDispatchTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/GuildDispatchTests.cs#L1)
- [Jondo.Unity.Server.Tests/GuildRankTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/GuildRankTests.cs#L1)
- [Jondo.Unity.Server.Tests/GuildStateTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/GuildStateTests.cs#L1)
- [Jondo.Unity.Server.Tests/AllianceRankTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/AllianceRankTests.cs#L1)
