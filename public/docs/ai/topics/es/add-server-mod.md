# Crear una extensión de servidor

[Effects V218](../../effects-v218/index-es.md) · [Crear un hechizo / mod](../../effects-v218/mod-es.md)

Contrato público, activación, aislamiento, hooks y limpieza.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Ruta de ejecución
IServerMod.cs define RegisterHook, RegisterCleanup, RegisterAuthenticatedControlRoute y RegisterCommand. ServerModLoader.LoadConfigured carga extensiones de ServerSettings y gestiona su ciclo de vida.

## Dónde modificar
Leer docs/writing-server-mods.md y docs/server-mod-contract.md, fixtures ServerMod y manifest real. Preferir contrato público a métodos internos. Definir ID, configuración y activación según formato real.

## Diagnóstico e invariantes
Probar desactivado/activado, arranque inválido, dependencia ausente, recarga si soportada y limpieza de hooks/comandos. No asumir que toda mecánica dispone de hook; comprobar contrato.

## Pruebas a ejecutar
ServerModLoaderTests; ServerModServicesTests en Jondo.Unity.Tests; ModConfigFilesTests y ModSettingsSchemaTests.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~ServerModLoaderTests|FullyQualifiedName~ModConfigFilesTests"
```

Comando propuesto; no ejecutado aquí.

## Pinned sources
- [Jondo.Unity.Contract/IServerMod.cs:76](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/IServerMod.cs#L76)
- [Jondo.Unity.Server/Mods/ServerModLoader.cs:35](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L35)
- [Jondo.Unity.Server/Mods/ServerModLoader.cs:83](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L83)
- [Jondo.Unity.Server/Mods/ServerModLoader.cs:143](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L143)
- [docs/writing-server-mods.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/writing-server-mods.md#L1)
- [docs/server-mod-contract.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/server-mod-contract.md#L1)
- [Jondo.Unity.Server.Tests/ServerModLoaderTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerModLoaderTests.cs#L1)
