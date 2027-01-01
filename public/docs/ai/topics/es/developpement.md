# Entorno de desarrollo

Compilar y ejecutar los proyectos .NET desde el código fuente.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Requisitos
Se necesita el SDK .NET 10. El servidor apunta a net10.0 y utiliza Avalonia, Microsoft.Data.Sqlite y Google.Protobuf, entre otras dependencias. En Linux el entorno de escritorio requiere las bibliotecas y la pantalla descritas en linux-desktop.md.

## Compilación
```bash
git clone https://github.com/Keka-Bron/JondoEmu.git
cd JondoEmu
git checkout 41ae9815d52d44d9ccd346810010acb5da96aea5
dotnet build Jondo.Unity.sln -c Release
```

## Ejecutar localmente
```bash
dotnet run --project Jondo.Unity.Server -c Release
dotnet run --project Jondo.Unity.Launcher -c Release
```
Para iteraciones rápidas, AGENTS.md recomienda desactivar el análisis de compatibilidad single-file. Manténgalo activado para las comprobaciones finales.
```bash
dotnet run --project Jondo.Unity.Server -p:EnableSingleFileAnalyzer=false -- --headless
```

## Precauciones
No utilice datos de producción para pruebas. Los mods de cliente pueden necesitar los ensamblados de la versión compatible; consulte las notas de compilación y el AGENTS.md más próximo.

## Pinned sources
- [AGENTS.md:3](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/AGENTS.md#L3)
- [Jondo.Unity.Server/Jondo.Unity.Server.csproj:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Jondo.Unity.Server.csproj#L1)
- [docs/linux-desktop.md:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/linux-desktop.md#L34)
- [docs/protocol-targets.md:21](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/protocol-targets.md#L21)
