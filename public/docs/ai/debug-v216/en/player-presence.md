# Ghost / invisible player

**player-presence · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Record old/new maps, session, character, instance and fight. MapPresenceService announces to new audience and removes from old; MapInformationMessages filters active sessions. Distinguish missing announcement from snapshot error; no global broadcast.

Source (path:line) (commit 41ae9815):
- Jondo.Unity.Server/Network/MapPresenceService.cs:20 — `internal async Task<int> AnnounceAsync(GameSession session, DbCharacter character)`
- Jondo.Unity.Server/Network/MapPresenceService.cs:56 — `internal async Task<int> RemoveAsync(GameMapAudience audience, long characterId, Guid exceptSessionId, int? directi`
- Jondo.Unity.Server/Network/MapInformationMessages.cs:121 — `foreach (var other in OtherPlayers(session, character.Id))`

Candidate tests not run:
- Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:145 — `public void Map_snapshot_excludes_fighters_spectators_inactive_sessions_and_other_maps_without_using_ambient_owner(`

V212 detailed guide: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/en/diag-player-presence.md).

[V214 impact (optional)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/player-presence.json).


## V215 graph: calls, callers and impacts
[V215 graph: calls, callers and impacts](../graph/player-presence.md) · [JSON](../graph/player-presence.json). 3 selected roots, 3/3 evidence positions mapped to a containing declaration. No runtime tests.

[Existing detailed guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/en/player-presence.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/en/player-presence.md).

## Verification contract
Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
