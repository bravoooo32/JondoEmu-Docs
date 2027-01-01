# Depurar movimiento e interacciones

Distinguir movimiento libre, combate, transición de mapa e interactivo.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Ruta de ejecución
MovementDispatch.TryHandleAsync reconoce movimiento y verifica sesión, personaje y mundo. Fija contexto combate/libre: combate usa FightHandler.HandleMovementAsync, en otro caso WorldMoveHandler. Interacciones usan InteractiveActionHandler.UseAsync; InteractiveUseMessages construye inicio/fin.

## Dónde modificar
Para cambio de mapa revisar despacho y WorldMoveHandler antes de presencia en cliente. Para interactivo registrar mapId, elementId y skill; revisar handler/datos/condiciones. Para fallo visual consultar MapInformationService/MapPresenceService.

## Diagnóstico e invariantes
Reproducir mover, cancelar, confirmar, transición mapa y combate. Evitar doble despacho si un hook de llegada inicia combate. Verificar liberación de interactivo y visibilidad a otros jugadores.

## Pruebas a ejecutar
MovementDispatchTests, InteractiveUseDispatchTests, MapInformationServiceTests y MapPresenceServiceTests.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~MovementDispatchTests|FullyQualifiedName~InteractiveUseDispatchTests|FullyQualifiedName~MapPresenceServiceTests"
```

Comando propuesto; no ejecutado aquí.

## Pinned sources
- [Jondo.Unity.Server/Network/MovementDispatch.cs:10](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MovementDispatch.cs#L10)
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:684](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L684)
- [Jondo.Unity.Server/Handlers/InteractiveActionHandler.cs:41](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/InteractiveActionHandler.cs#L41)
- [Jondo.Unity.Server/Network/InteractiveUseMessages.cs:8](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/InteractiveUseMessages.cs#L8)
- [Jondo.Unity.Server/Network/MapPresenceService.cs:16](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapPresenceService.cs#L16)
- [Jondo.Unity.Server/Network/MapInformationService.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L1)
- [Jondo.Unity.Server.Tests/MovementDispatchTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MovementDispatchTests.cs#L1)
- [Jondo.Unity.Server.Tests/InteractiveUseDispatchTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/InteractiveUseDispatchTests.cs#L1)
- [Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs#L1)
