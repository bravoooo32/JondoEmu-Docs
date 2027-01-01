# Add a server setting

Property, default, loading, saving and actual consumer.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Execution path
ServerSettings.Current uses Load; LoadAtStartup and Read are loading paths, Save persists settings. UseForTests permits test settings. ModSettings has its own reading path.

## Where to change
Add a consistent property and identify its precise business consumer; determine restart vs live behavior by checking that consumer. Use dedicated mod settings for an extension rather than arbitrary global fields.

## Diagnosis and invariants
Test old file without property, default, invalid value, save/read round-trip and business behavior. Check configuration UI/API if it exposes the setting; do not assume live reload.

## Tests to run
ModConfigFilesTests and ModSettingsSchemaTests for mod settings; add a focused business test for global settings.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~ModConfigFilesTests|FullyQualifiedName~ModSettingsSchemaTests"
```

Suggested command; not run here.

## Pinned sources
- [Jondo.Unity.Server/ServerSettings.cs:282](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/ServerSettings.cs#L282)
- [Jondo.Unity.Server/ServerSettings.cs:320](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/ServerSettings.cs#L320)
- [Jondo.Unity.Server/ServerSettings.cs:336](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/ServerSettings.cs#L336)
- [Jondo.Unity.Server/ServerSettings.cs:427](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/ServerSettings.cs#L427)
- [Jondo.Unity.Server/ServerSettings.cs:476](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/ServerSettings.cs#L476)
- [Jondo.Unity.Server.Tests/ModConfigFilesTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ModConfigFilesTests.cs#L1)
- [Jondo.Unity.Server.Tests/ModSettingsSchemaTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ModSettingsSchemaTests.cs#L1)
