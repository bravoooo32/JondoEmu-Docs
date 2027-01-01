# Personnage fantôme / invisible

**player-presence · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Relever ancienne/nouvelle map, session, personnage, instance et combat. MapPresenceService annonce au nouvel audience, retire de l’ancien; MapInformationMessages filtre sessions actives. Distinguer annonce manquante et snapshot erroné. Ne pas diffuser globalement.

Code source (chemin:ligne) (commit 41ae9815):
- Jondo.Unity.Server/Network/MapPresenceService.cs:20 — `internal async Task<int> AnnounceAsync(GameSession session, DbCharacter character)`
- Jondo.Unity.Server/Network/MapPresenceService.cs:56 — `internal async Task<int> RemoveAsync(GameMapAudience audience, long characterId, Guid exceptSessionId, int? directi`
- Jondo.Unity.Server/Network/MapInformationMessages.cs:121 — `foreach (var other in OtherPlayers(session, character.Id))`

Tests candidats non exécutés:
- Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:145 — `public void Map_snapshot_excludes_fighters_spectators_inactive_sessions_and_other_maps_without_using_ambient_owner(`

Guide détaillé V212: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/fr/diag-player-presence.md).

[Impact V214 (optionnel)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/player-presence.json).


## Graphe V215 : appels, appelants et impacts
[Graphe V215 : appels, appelants et impacts](../graph/player-presence.md) · [JSON](../graph/player-presence.json). 3 selected roots, 3/3 evidence positions mapped to a containing declaration. No runtime tests.

[Guide détaillé existant](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/fr/player-presence.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/fr/player-presence.md).

## Contrat de vérification
Ne pas supposer que le bug est causé par une référence. Ouvre le code du commit, vérifie les conditions et les données, puis propose une correction minimale et un test ciblé. Ne prétends pas avoir compilé ou exécuté sans résultat.
