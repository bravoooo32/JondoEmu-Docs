# Ghost / invisible player

Record old/new maps, session, character, instance and fight. MapPresenceService announces to new audience and removes from old; MapInformationMessages filters active sessions. Distinguish missing announcement from snapshot error; no global broadcast.

Source (path:line) (commit 41ae9815):
- Jondo.Unity.Server/Network/MapPresenceService.cs:20 — `internal async Task<int> AnnounceAsync(GameSession session, DbCharacter character)`
- Jondo.Unity.Server/Network/MapPresenceService.cs:56 — `internal async Task<int> RemoveAsync(GameMapAudience audience, long characterId, Guid exceptSessionId, int? directi`
- Jondo.Unity.Server/Network/MapInformationMessages.cs:121 — `foreach (var other in OtherPlayers(session, character.Id))`

Candidate tests not run:
- Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:145 — `public void Map_snapshot_excludes_fighters_spectators_inactive_sessions_and_other_maps_without_using_ambient_owner(`

V212 detailed guide: [V212](../../topics/en/diag-player-presence.md).

[V214 impact (optional)](../../impact/topics/player-presence.json).
