# Server extensions and mods

[Effects V218](../../effects-v218/index-en.md) · [Create a spell / mod](../../effects-v218/mod-en.md)

Shared contract, packaging and extension lifecycle.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Contract
Server mods are .NET 10 libraries loaded from mods/. IServerMod.cs defines ServerModApi.Version = 2 at this revision.
```csharp
public interface IServerMod
{
    void Initialize(IServerModHost host);
    void StartGameplay() { }
    void Shutdown() { }
}
```
Limited excerpt; the full interface also defines settings, status and action methods.

## Packaging
A package has manifest.json and a server assembly. The manifest includes id, version, serverApiVersion and serverAssembly. API version must match the host; see writing-server-mods.md for a complete example.

## Services and hooks
IServerModHost exposes GetService<T>(), RegisterHook<T>(), RegisterCleanup(...) and RegisterAuthenticatedControlRoute(...). RegisterCommand(...) registers a command with a minimum role. Operations remain controlled by the server.

## Playerbots
An optional package, disabled until enabled by the owner. Its configurable population is not a hardware capacity benchmark. See playerbots.md.

## Pinned sources
- [Jondo.Unity.Contract/IServerMod.cs:5](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/IServerMod.cs#L5)
- [Jondo.Unity.Contract/IServerMod.cs:52](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/IServerMod.cs#L52)
- [docs/server-mod-contract.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/server-mod-contract.md#L1)
- [docs/writing-server-mods.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/writing-server-mods.md#L1)
- [docs/playerbots.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/playerbots.md#L1)
