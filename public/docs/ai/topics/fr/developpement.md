# Environnement de développement

Compiler et lancer les projets .NET à partir du code source.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Prérequis
Le SDK .NET 10 est requis pour compiler. Le serveur cible `net10.0` et utilise notamment Avalonia, Microsoft.Data.Sqlite et Google.Protobuf. Les applications desktop Linux nécessitent aussi les bibliothèques et un affichage décrits dans linux-desktop.md.

## Compilation
```bash
git clone https://github.com/Keka-Bron/JondoEmu.git
cd JondoEmu
git checkout 41ae9815d52d44d9ccd346810010acb5da96aea5
dotnet build Jondo.Unity.sln -c Release
```

## Démarrer en local
```bash
dotnet run --project Jondo.Unity.Server -c Release
dotnet run --project Jondo.Unity.Launcher -c Release
```
Pour une boucle de développement rapide, AGENTS.md propose de désactiver l’analyse de compatibilité single-file ; conservez-la pour les vérifications finales.
```bash
dotnet run --project Jondo.Unity.Server -p:EnableSingleFileAnalyzer=false -- --headless
```

## Précautions
N’utilisez pas les données de production pour les tests. Des projets liés aux mods client peuvent nécessiter les assemblages du client cible ; consultez les guides officiels de compilation et le fichier AGENTS.md du composant concerné.

## Pinned sources
- [AGENTS.md:3](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/AGENTS.md#L3)
- [Jondo.Unity.Server/Jondo.Unity.Server.csproj:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Jondo.Unity.Server.csproj#L1)
- [docs/linux-desktop.md:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/linux-desktop.md#L34)
- [docs/protocol-targets.md:21](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/protocol-targets.md#L21)
