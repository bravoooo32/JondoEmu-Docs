# Extensiones y mods de servidor

[Effects V218](../../effects-v218/index-es.md) · [Crear un hechizo / mod](../../effects-v218/mod-es.md)

Contrato compartido, empaquetado y ciclo de vida.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Contrato
Los mods de servidor son bibliotecas .NET 10 cargadas desde mods/. IServerMod.cs define ServerModApi.Version = 2 en esta revisión.
```csharp
public interface IServerMod
{
    void Initialize(IServerModHost host);
    void StartGameplay() { }
    void Shutdown() { }
}
```
Extracto limitado: la interfaz completa incluye métodos de ajustes, estado y acciones.

## Empaquetado
Un paquete contiene manifest.json y un ensamblado. El manifiesto incluye id, version, serverApiVersion y serverAssembly. La versión de API debe coincidir con el host; consulte writing-server-mods.md para un ejemplo completo.

## Servicios y hooks
IServerModHost ofrece GetService<T>(), RegisterHook<T>(), RegisterCleanup(...) y RegisterAuthenticatedControlRoute(...). RegisterCommand(...) registra un comando con rol mínimo. Las operaciones siguen bajo control del servidor.

## Playerbots
Paquete opcional, desactivado hasta que el propietario lo habilite. La población configurable no es una prueba de capacidad del hardware. Consulte playerbots.md.

## Pinned sources
- [Jondo.Unity.Contract/IServerMod.cs:5](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/IServerMod.cs#L5)
- [Jondo.Unity.Contract/IServerMod.cs:52](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/IServerMod.cs#L52)
- [docs/server-mod-contract.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/server-mod-contract.md#L1)
- [docs/writing-server-mods.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/writing-server-mods.md#L1)
- [docs/playerbots.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/playerbots.md#L1)
