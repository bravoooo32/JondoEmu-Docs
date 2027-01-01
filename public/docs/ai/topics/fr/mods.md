# Extensions et mods serveur

[Effects V218](../../effects-v218/index-fr.md) · [Créer un sort / mod](../../effects-v218/mod-fr.md)

Contrat public, packaging et cycle de vie des extensions.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Contrat
Les extensions serveur sont des bibliothèques .NET 10 chargées depuis mods/. Le contrat IServerMod.cs définit ServerModApi.Version = 2 sur ce commit.

```csharp
public interface IServerMod
{
    void Initialize(IServerModHost host);
    void StartGameplay() { }
    void Shutdown() { }
}
```
Extrait limité du contrat ; l’interface complète déclare également des méthodes de paramètres, de statut et d’actions.

## Packaging
Un package contient un manifest.json et son assembly serveur ; le manifeste indique notamment id, version, serverApiVersion et serverAssembly. La version d’API doit correspondre au contrat du serveur. Suivez writing-server-mods.md pour un exemple complet.

## Services et hooks
IServerModHost fournit GetService<T>(), RegisterHook<T>(), RegisterCleanup(...) et RegisterAuthenticatedControlRoute(...). RegisterCommand(...) enregistre une commande avec un rôle minimum. Les actions restent sous le contrôle du serveur.

## Playerbots
Le package est facultatif, désactivé tant que le propriétaire ne l’active pas. Sa population configurée ne constitue pas un benchmark de capacité matérielle. Voir playerbots.md.

## Pinned sources
- [Jondo.Unity.Contract/IServerMod.cs:5](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/IServerMod.cs#L5)
- [Jondo.Unity.Contract/IServerMod.cs:52](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/IServerMod.cs#L52)
- [docs/server-mod-contract.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/server-mod-contract.md#L1)
- [docs/writing-server-mods.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/writing-server-mods.md#L1)
- [docs/playerbots.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/playerbots.md#L1)
