# Personaje invisible o fantasma tras cambiar de mapa

Otro jugador no ve al personaje, lo ve en el mapa antiguo o se mezclan instancias.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Información que recopilar
- Mapas/instancias anterior y nueva, IDs de personajes no secretos, estado combate/espectador, perfil y secuencia; al menos dos clientes.
- Registrar quién ve a quién antes, al llegar y al actualizar.
## Árbol de diagnóstico — comprobar en este orden
1. Comprobar estado de sesión y mapa capturado antes de mutar. MapPresenceService.TravelAsync retira al actor de instancia anterior si difiere y llama AnnounceAsync para la nueva. Revisar destinatarios, misma instancia y exclusión del viajero.
2. Si viaje correcto pero jugador falta al cargar, revisar MapInformationService.SendAsync/RefreshActorsAsync y OtherPlayers en MapInformationMessages; comparar instantánea con eventos incrementales.
3. Si aparece otra instancia o combatiente, revisar GameMapAudience/SessionRegistry en vez de ampliar difusión global. Si lista servidor correcta, revisar codec cliente.
## Validación e invariantes
- Dos clientes en mismo mapa, otro mapa y otra instancia; comprobar retirada, aparición y no duplicados.
- Conservar aislamiento de combatientes, espectadores e instancias privadas aun si falla un destinatario.
## Precedente documentado
TypedMapSnapshotTests cubre diferentes dueños de merkasako; MapPresenceServiceTests comprueba retirada y anuncio usando la audiencia anterior capturada.
## Herramientas de búsqueda IA
```bash
python impact.py TravelAsync --depth 2
python impact.py AnnounceAsync --depth 2
python impact.py RefreshActorsAsync --depth 2
python impact.py GameMapAudience --depth 2
python impact.py SessionRegistry --depth 2
```
## Pruebas candidatas, no ejecutadas aquí
- `MapPresenceServiceTests` — `Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:14`
- `MapPresenceServiceTests` — `Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:145`
- `TypedMapSnapshotTests` — `Jondo.Unity.Tests/World/TypedMapSnapshotTests.cs:14`
```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~MapPresenceServiceTests"
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~TypedMapSnapshotTests"
```
## Guías relacionadas
- [Depurar movimiento e interacciones](debug-world.md)
- [Depurar fuga de contexto del jugador](debug-session.md)
- [Acción sin respuesta o funciona solo en una versión](diag-protocol.md)

## Pinned sources
- [Jondo.Unity.Server/Network/MapPresenceService.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapPresenceService.cs#L20)
- [Jondo.Unity.Server/Network/MapPresenceService.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapPresenceService.cs#L39)
- [Jondo.Unity.Server/Network/MapPresenceService.cs:45](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapPresenceService.cs#L45)
- [Jondo.Unity.Server/Network/MapInformationService.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L42)
- [Jondo.Unity.Server/Network/MapInformationService.cs:103](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L103)
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:121](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L121)
- [Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:14](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs#L14)
- [Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:145](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs#L145)
- [Jondo.Unity.Tests/World/TypedMapSnapshotTests.cs:14](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/TypedMapSnapshotTests.cs#L14)
