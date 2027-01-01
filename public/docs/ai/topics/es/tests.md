# Pruebas y validación

Distinguir pruebas de código, ensayos con cliente y pruebas del protocolo.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Colecciones de pruebas
El repositorio separa Jondo.Unity.Tests, Jondo.Unity.Server.Tests, pruebas de protocolo Connection y Game y pruebas Wakfu y Dofus2.
```bash
dotnet test Jondo.Unity.Tests -c Release
dotnet test Jondo.Unity.Server.Tests -c Release
dotnet test Jondo.Unity.Protocol.Connection.Tests -c Release
```

## Validar un comportamiento
Una declaración C# no demuestra que una mecánica funcione en el juego. Compruebe la ruta de ejecución, las pruebas asociadas y una reproducción con un cliente compatible. Las capturas históricas descritas en docs/README.md no se distribuyen en el repositorio; las mediciones son específicas de su revisión.

## Depuración con IA
MCP es una herramienta de desarrollo. Las rutas de prueba requieren JONDO_TEST_KEY. Consulte [herramientas MCP](mcp.md).

## Pinned sources
- [README.md:1056](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/README.md#L1056)
- [docs/linux-desktop.md:187](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/linux-desktop.md#L187)
- [docs/README.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/README.md#L1)
- [docs/mcp.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/mcp.md#L1)
