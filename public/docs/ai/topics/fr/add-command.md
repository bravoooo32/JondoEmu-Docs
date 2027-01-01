# Ajouter une commande administrateur

Enregistrement, permissions, dispatch, réponse et test négatif.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chemin d’exécution
CommandHandler contient Uso, HaceFalta et Names, puis TryHandleAsync distribue les commandes. Les commandes de staff passent aussi par CommandHandler.Admin.cs. La commande .item passe par ItemAsync. RegisterModCommand fournit un chemin d’extension.

## Où modifier
Choisir : extension via IServerModHost.RegisterCommand pour un mod, ou commande intégrée avec usage, rôle minimum, catégorie et dispatch cohérents. Réutiliser les services existants ; ne pas contourner le contrôle de rôle.

## Diagnostic et invariants
Tester commande inconnue, mauvais rôle, arguments absents/invalides, succès et absence d’effet pour un refus. Pour .item, vérifier l’acteur et le service qui modifie l’inventaire. Examiner les réponses localisées.

## Tests à exécuter
AdminCommandTests et RolledItemCapTests. Pour un mod, ServerModLoaderTests (autre projet).

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~AdminCommandTests|FullyQualifiedName~RolledItemCapTests"
```

Commande proposée ; non exécutée ici.

## Pinned sources
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:48](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L48)
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:126](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L126)
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:271](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L271)
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:326](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L326)
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:482](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L482)
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:1182](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L1182)
- [Jondo.Unity.Server/Handlers/CommandHandler.Admin.cs:164](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.Admin.cs#L164)
- [Jondo.Unity.Contract/IServerMod.cs:89](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/IServerMod.cs#L89)
- [Jondo.Unity.Tests/Commands/AdminCommandTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Commands/AdminCommandTests.cs#L1)
