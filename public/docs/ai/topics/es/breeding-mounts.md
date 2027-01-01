# Cambiar cría y monturas

Solicitudes de cercado, simulación, clonación, extracción y cría.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Ruta de ejecución
BreedingDispatch.TryHandleAsync distribuye solicitudes a BreedingHandler: SimulateFuelAsync, ExtractAsync, CloneAsync, PreviewMatingAsync y BreedAsync. Mounts.Initialize carga información; Breeding y Mounts son puntos distintos.

## Dónde modificar
Identificar protocolo, datos de montura, cercado e IDs. Para reglas seguir simulación y acción efectiva; para visual/decodificación comenzar perfil y despacho.

## Diagnóstico e invariantes
Verificar rechazo propietario/cercado, simulación sin mutación, coste/creación y reconexión. Coherencia vista/acción; separar protocolo normal y moderno.

## Pruebas a ejecutar
BreedingDispatchTests y BreedingRequestTests (Protocol.Game.Tests).

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~BreedingDispatchTests"
```

Comando propuesto; no ejecutado aquí.

## Pinned sources
- [Jondo.Unity.Server/Network/BreedingDispatch.cs:11](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/BreedingDispatch.cs#L11)
- [Jondo.Unity.Server/Network/BreedingDispatch.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/BreedingDispatch.cs#L33)
- [Jondo.Unity.Server/Handlers/BreedingHandler.cs:66](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/BreedingHandler.cs#L66)
- [Jondo.Unity.Server/Managers/Mounts.cs:54](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Mounts.cs#L54)
- [Jondo.Unity.Server/Managers/Breeding.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Breeding.cs#L1)
- [Jondo.Unity.Server.Tests/BreedingDispatchTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/BreedingDispatchTests.cs#L1)
- [Jondo.Unity.Protocol.Game.Tests/BreedingRequestTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Tests/BreedingRequestTests.cs#L1)
