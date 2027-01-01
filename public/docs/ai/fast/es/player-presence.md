# Personaje fantasma / invisible

Registrar mapa anterior/nuevo, sesión, personaje, instancia y combate. MapPresenceService anuncia al nuevo público y elimina del anterior; MapInformationMessages filtra sesiones activas. Diferenciar anuncio y snapshot; no difundir globalmente.

Código fuente (ruta:línea) (commit 41ae9815):
- Jondo.Unity.Server/Network/MapPresenceService.cs:20 — `internal async Task<int> AnnounceAsync(GameSession session, DbCharacter character)`
- Jondo.Unity.Server/Network/MapPresenceService.cs:56 — `internal async Task<int> RemoveAsync(GameMapAudience audience, long characterId, Guid exceptSessionId, int? directi`
- Jondo.Unity.Server/Network/MapInformationMessages.cs:121 — `foreach (var other in OtherPlayers(session, character.Id))`

Pruebas candidatas no ejecutadas:
- Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:145 — `public void Map_snapshot_excludes_fighters_spectators_inactive_sessions_and_other_maps_without_using_ambient_owner(`

Guía detallada V212: [V212](../../topics/es/diag-player-presence.md).

[Impacto V214 (opcional)](../../impact/topics/player-presence.json).
