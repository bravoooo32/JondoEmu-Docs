# Project overview

Purpose, scope and supported game client versions.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## What is JondoEmu?
JondoEmu is an open-source C# server emulator built on .NET 10. Its separate server, launcher and world editor support several game clients. The repository is licensed under MIT.

## Game versions
| Client | Upstream reported status | Notes |
| --- | --- | --- |
| Dofus 3.6.10.11 / 3.6.10.10 | Main | Stable profile; client mods supported by design |
| Dofus 3.8.2.5 | Experimental | Separate protocol profile |
| Dofus 2.07 (2.7.6) | Experimental | Separate Flash frontend |
| Wakfu 1.94.3 | Experimental | Wakfu server and protocol |
GameVersion.cs defines the versions offered by the launcher. Accounts may be shared depending on configuration, whereas incompatible clients keep characters apart. Client version, release tag and source revision are different concepts.

## Reading the documentation
Start with [installation](installation.md) and [architecture](architecture.md) to locate the components. Use the [reference index](references.md) to find declarations and files.

## Pinned sources
- [README.md:9](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/README.md#L9)
- [Jondo.Unity.Core/GameVersion.cs:12](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Core/GameVersion.cs#L12)
- [LICENSE:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/LICENSE#L1)
