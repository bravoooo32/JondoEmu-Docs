# Development environment

Build and run the .NET projects from source.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Prerequisites
The .NET 10 SDK is required. The server targets net10.0 and uses Avalonia, Microsoft.Data.Sqlite and Google.Protobuf among other dependencies. Linux desktop builds also require the display and libraries described in linux-desktop.md.

## Build
```bash
git clone https://github.com/Keka-Bron/JondoEmu.git
cd JondoEmu
git checkout 41ae9815d52d44d9ccd346810010acb5da96aea5
dotnet build Jondo.Unity.sln -c Release
```

## Run locally
```bash
dotnet run --project Jondo.Unity.Server -c Release
dotnet run --project Jondo.Unity.Launcher -c Release
```
For quick development iterations, AGENTS.md suggests disabling the single-file compatibility analyzer. Keep it enabled for final verification.
```bash
dotnet run --project Jondo.Unity.Server -p:EnableSingleFileAnalyzer=false -- --headless
```

## Precautions
Never test against production data. Client mod projects may require assemblies from the matching game client; consult the upstream build notes and the closest AGENTS.md.

## Pinned sources
- [AGENTS.md:3](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/AGENTS.md#L3)
- [Jondo.Unity.Server/Jondo.Unity.Server.csproj:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Jondo.Unity.Server.csproj#L1)
- [docs/linux-desktop.md:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/linux-desktop.md#L34)
- [docs/protocol-targets.md:21](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/protocol-targets.md#L21)
