# Dofus2Presets — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2presets.json) | [all static SQL references](../references/dofus2presets.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2Presets.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Presets.cs#L38) — `Jondo.Unity.Server.Dofus2.Dofus2Presets.Open()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| PresetId | INTEGER | yes | 2 | — |
| SymbolId | INTEGER | yes | — | — |
| Items | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Dofus2Presets_1 (CharacterId, PresetId) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:79](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L79) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| PresetId | INTEGER | yes | 2 | — |
| SymbolId | INTEGER | yes | — | — |
| Items | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Dofus2Presets_1 (CharacterId, PresetId) UNIQUE

## Static SQL read/write/migration candidates (7)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Presets.cs:49](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Presets.cs#L49) — `Jondo.Unity.Server.Dofus2.Dofus2Presets.Of(Jondo.Unity.Server.Dofus2.Dofus2Player)` — `FROM Dofus2Presets`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Presets.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Presets.cs#L70) — `Jondo.Unity.Server.Dofus2.Dofus2Presets.Save(Jondo.Unity.Server.Dofus2.Dofus2Player, Jondo.Unity.Server.Dofus2.Dofus2Presets.Kept)` — `INSERT OR REPLACE INTO Dofus2Presets`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Presets.cs:131](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Presets.cs#L131) — `Jondo.Unity.Server.Dofus2.Dofus2Presets.DeleteAsync(Jondo.Unity.Server.Dofus2.Dofus2Player, int)` — `DELETE FROM Dofus2Presets`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2Presets.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Presets.cs#L38) — `Jondo.Unity.Server.Dofus2.Dofus2Presets.Open()` — `CREATE TABLE IF NOT EXISTS Dofus2Presets`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:79](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L79) (test source; not executed) — `CREATE TABLE Dofus2Presets`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:127](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L127) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.World(string, string, int)` (test source; not executed) — `INSERT INTO Dofus2Presets`
- READ — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:246](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L246) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.The_players_of_a_second_world_join_those_of_the_first()` (test source; not executed) — `FROM Dofus2Presets`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Presets");
SELECT COUNT(*) FROM "Dofus2Presets";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
