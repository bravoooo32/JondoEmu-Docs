# Cambiar mazmorras o accesos

Contenido, acceso, llave, progreso guardado y salida.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Ruta de ejecución
DungeonHandler.EnterNewRunAsync inicia recorrido; EnterByMatchAsync y EnterByItemAsync son entradas distintas. DungeonProgress.SavedRoom y SetHubWin gestionan progreso. DungeonAdmission trata acceso y débitos; LeaveAsync salida.

## Dónde modificar
Identificar dungeonId, mapa entrada/sala, NPC/respuesta y llave. Para sala catálogo y DungeonManager; para rechazo/llave DungeonHandler y DungeonAdmission. No cambiar otra entrada sin evidencia.

## Diagnóstico e invariantes
Reproducir sin/con llave, retomar, grupo y salir; comprobar débito único, progreso y mapa retorno. Probar desconexión.

## Pruebas a ejecutar
DungeonBossRoomTests (Server.Tests), DungeonDataTests y DungeonPlacementTests.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~DungeonDataTests|FullyQualifiedName~DungeonPlacementTests"
```

Comando propuesto; no ejecutado aquí.

## Pinned sources
- [Jondo.Unity.Server/Handlers/DungeonHandler.cs:258](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonHandler.cs#L258)
- [Jondo.Unity.Server/Handlers/DungeonHandler.cs:436](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonHandler.cs#L436)
- [Jondo.Unity.Server/Handlers/DungeonHandler.cs:474](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonHandler.cs#L474)
- [Jondo.Unity.Server/Handlers/DungeonHandler.cs:604](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonHandler.cs#L604)
- [Jondo.Unity.Server/Managers/DungeonProgress.cs:54](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonProgress.cs#L54)
- [Jondo.Unity.Server/Managers/DungeonProgress.cs:83](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonProgress.cs#L83)
- [Jondo.Unity.Server/Handlers/DungeonAdmission.cs:149](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonAdmission.cs#L149)
- [Jondo.Unity.Tests/Content/DungeonDataTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Content/DungeonDataTests.cs#L1)
- [Jondo.Unity.Tests/Combat/DungeonPlacementTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/DungeonPlacementTests.cs#L1)
- [Jondo.Unity.Server.Tests/DungeonBossRoomTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/DungeonBossRoomTests.cs#L1)
