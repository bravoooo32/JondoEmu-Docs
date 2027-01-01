# Personaje invisible o fantasma tras cambiar de mapa

**diag-player-presence · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Objetivo
Otro jugador no ve al personaje, lo ve en el mapa antiguo o se mezclan instancias.

## Recopilar
- Mapas/instancias anterior y nueva, IDs de personajes no secretos, estado combate/espectador, perfil y secuencia; al menos dos clientes.
- Registrar quién ve a quién antes, al llegar y al actualizar.

## Diagnóstico / flujo
1. Comprobar estado de sesión y mapa capturado antes de mutar. MapPresenceService.TravelAsync retira al actor de instancia anterior si difiere y llama AnnounceAsync para la nueva. Revisar destinatarios, misma instancia y exclusión del viajero.
2. Si viaje correcto pero jugador falta al cargar, revisar MapInformationService.SendAsync/RefreshActorsAsync y OtherPlayers en MapInformationMessages; comparar instantánea con eventos incrementales.
3. Si aparece otra instancia o combatiente, revisar GameMapAudience/SessionRegistry en vez de ampliar difusión global. Si lista servidor correcta, revisar codec cliente.

## Evidencia del código
- [Jondo.Unity.Server/Network/MapPresenceService.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapPresenceService.cs#L20) — AnnounceAsync
- [Jondo.Unity.Server/Network/MapPresenceService.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapPresenceService.cs#L39) — TravelAsync
- [Jondo.Unity.Server/Network/MapPresenceService.cs:45](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapPresenceService.cs#L45) — RemoveAsync
- [Jondo.Unity.Server/Network/MapInformationService.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L42) — SendAsync
- [Jondo.Unity.Server/Network/MapInformationService.cs:103](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L103) — RefreshActorsAsync
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:121](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L121) — OtherPlayers

## Datos y persistencia
—

SQL V217: [Characters](../../sql-v217/tables/characters.md)


## Pruebas candidatas (no ejecutadas)
- [Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:14](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs#L14) — Travel_notifies
- [Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:145](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs#L145) — Map_snapshot_excludes
- [Jondo.Unity.Tests/World/TypedMapSnapshotTests.cs:14](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/TypedMapSnapshotTests.cs#L14) — Changing_bag_owner

## Límites / invariantes
- Dos clientes en mismo mapa, otro mapa y otra instancia; comprobar retirada, aparición y no duplicados.
- Conservar aislamiento de combatientes, espectadores e instancias privadas aun si falla un destinatario.
TypedMapSnapshotTests cubre diferentes dueños de merkasako; MapPresenceServiceTests comprueba retirada y anuncio usando la audiencia anterior capturada.

## Grafo V215: llamadas, llamadores e impactos
[Grafo V215: llamadas, llamadores e impactos](../graph/diag-player-presence.md) · [JSON](../graph/diag-player-presence.json). 5 selected roots, 6/6 evidence positions mapped to a containing declaration. No runtime tests.

[Guía detallada existente](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/es/diag-player-presence.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/es/diag-player-presence.md).

## Contrato de verificación
No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.
