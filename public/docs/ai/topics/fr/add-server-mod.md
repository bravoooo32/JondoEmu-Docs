# Créer une extension serveur

[Effects V218](../../effects-v218/index-fr.md) · [Créer un sort / mod](../../effects-v218/mod-fr.md)

Contrat public, activation, isolation, hooks et nettoyage.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chemin d’exécution
IServerMod.cs définit le contrat public : RegisterHook, RegisterCleanup, RegisterAuthenticatedControlRoute et RegisterCommand. ServerModLoader.LoadConfigured charge les extensions selon ServerSettings ; le loader gère les packages démarrés et leur cycle de vie.

## Où modifier
Lire docs/writing-server-mods.md et docs/server-mod-contract.md, puis les fixtures ServerMod et un manifest existant. Réutiliser le contrat plutôt que dépendre de méthodes internes. Définir ID, paramètres et activation selon le format réel.

## Diagnostic et invariants
Tester désactivé/activé, démarrage invalide, dépendance absente, rechargement si supporté et nettoyage des hooks/commandes. Ne pas supposer que toutes les mécaniques disposent d’un hook ; vérifier le contrat.

## Tests à exécuter
ServerModLoaderTests, ServerModServicesTests dans Jondo.Unity.Tests, ModConfigFilesTests et ModSettingsSchemaTests.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~ServerModLoaderTests|FullyQualifiedName~ModConfigFilesTests"
```

Commande proposée ; non exécutée ici.

## Pinned sources
- [Jondo.Unity.Contract/IServerMod.cs:76](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/IServerMod.cs#L76)
- [Jondo.Unity.Server/Mods/ServerModLoader.cs:35](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L35)
- [Jondo.Unity.Server/Mods/ServerModLoader.cs:83](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L83)
- [Jondo.Unity.Server/Mods/ServerModLoader.cs:143](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L143)
- [docs/writing-server-mods.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/writing-server-mods.md#L1)
- [docs/server-mod-contract.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/server-mod-contract.md#L1)
- [Jondo.Unity.Server.Tests/ServerModLoaderTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerModLoaderTests.cs#L1)
