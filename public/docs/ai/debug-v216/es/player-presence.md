# Personaje fantasma / invisible

**player-presence · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Registrar mapa anterior/nuevo, sesión, personaje, instancia y combate. MapPresenceService anuncia al nuevo público y elimina del anterior; MapInformationMessages filtra sesiones activas. Diferenciar anuncio y snapshot; no difundir globalmente.

Código fuente (ruta:línea) (commit 41ae9815):
- Jondo.Unity.Server/Network/MapPresenceService.cs:20 — `internal async Task<int> AnnounceAsync(GameSession session, DbCharacter character)`
- Jondo.Unity.Server/Network/MapPresenceService.cs:56 — `internal async Task<int> RemoveAsync(GameMapAudience audience, long characterId, Guid exceptSessionId, int? directi`
- Jondo.Unity.Server/Network/MapInformationMessages.cs:121 — `foreach (var other in OtherPlayers(session, character.Id))`

Pruebas candidatas no ejecutadas:
- Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:145 — `public void Map_snapshot_excludes_fighters_spectators_inactive_sessions_and_other_maps_without_using_ambient_owner(`

Guía detallada V212: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/es/diag-player-presence.md).

[Impacto V214 (opcional)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/player-presence.json).


## Grafo V215: llamadas, llamadores e impactos
[Grafo V215: llamadas, llamadores e impactos](../graph/player-presence.md) · [JSON](../graph/player-presence.json). 3 selected roots, 3/3 evidence positions mapped to a containing declaration. No runtime tests.

[Guía detallada existente](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/es/player-presence.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/es/player-presence.md).

## Contrato de verificación
No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.
