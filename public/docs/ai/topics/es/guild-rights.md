# Cambiar gremios y permisos

Miembros, rango, autorización y respuesta cliente.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Ruta de ejecución
GuildHandler.CreateAsync recibe GuildCreationValidRequest; GuildStore contiene modelos y derechos empaquetados; GuildRankRights.Decode interpreta derechos. Despacho y GuildDispatchTests/GuildRankTests completan ruta.

## Dónde modificar
Identificar acción (invitar, rango, cofre, sala) y permisos. Cambiar servicio y modelo de derechos; no saltar Decode ni roles con respuesta de red.

## Diagnóstico e invariantes
Probar propietario, miembro permitido/rechazado, no miembro y actualización a otros jugadores. Verificar persistencia después de reinicio.

## Pruebas a ejecutar
GuildDispatchTests, GuildRankTests, GuildStateTests y AllianceRankTests si afecta alianzas.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~GuildDispatchTests|FullyQualifiedName~GuildRankTests|FullyQualifiedName~GuildStateTests"
```

Comando propuesto; no ejecutado aquí.

## Pinned sources
- [Jondo.Unity.Server/Handlers/GuildHandler.cs:72](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/GuildHandler.cs#L72)
- [Jondo.Unity.Server/Managers/GuildStore.cs:73](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L73)
- [Jondo.Unity.Server/Managers/GuildRankRights.cs:12](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRankRights.cs#L12)
- [Jondo.Unity.Server.Tests/GuildDispatchTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/GuildDispatchTests.cs#L1)
- [Jondo.Unity.Server.Tests/GuildRankTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/GuildRankTests.cs#L1)
- [Jondo.Unity.Server.Tests/GuildStateTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/GuildStateTests.cs#L1)
- [Jondo.Unity.Server.Tests/AllianceRankTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/AllianceRankTests.cs#L1)
