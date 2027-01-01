# Create a server extension

[Effects V218](../../effects-v218/index-en.md) · [Create a spell / mod](../../effects-v218/mod-en.md)

Public contract, enablement, isolation, hooks and cleanup.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Execution path
IServerMod.cs defines RegisterHook, RegisterCleanup, RegisterAuthenticatedControlRoute and RegisterCommand. ServerModLoader.LoadConfigured loads enabled extensions from ServerSettings and manages package lifecycle.

## Where to change
Read docs/writing-server-mods.md and docs/server-mod-contract.md, then ServerMod fixtures and an existing manifest. Prefer the public contract over internal methods. Define ID, settings and enablement using the real format.

## Diagnosis and invariants
Test disabled/enabled, invalid startup, missing dependency, reload when supported, and cleanup of hooks/commands. Do not assume every mechanic has a hook; check the contract.

## Tests to run
ServerModLoaderTests; ServerModServicesTests in Jondo.Unity.Tests; ModConfigFilesTests and ModSettingsSchemaTests.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~ServerModLoaderTests|FullyQualifiedName~ModConfigFilesTests"
```

Suggested command; not run here.

## Pinned sources
- [Jondo.Unity.Contract/IServerMod.cs:76](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/IServerMod.cs#L76)
- [Jondo.Unity.Server/Mods/ServerModLoader.cs:35](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L35)
- [Jondo.Unity.Server/Mods/ServerModLoader.cs:83](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L83)
- [Jondo.Unity.Server/Mods/ServerModLoader.cs:143](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L143)
- [docs/writing-server-mods.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/writing-server-mods.md#L1)
- [docs/server-mod-contract.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/server-mod-contract.md#L1)
- [Jondo.Unity.Server.Tests/ServerModLoaderTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerModLoaderTests.cs#L1)
