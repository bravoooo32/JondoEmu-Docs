# CharacterDungeonHubWins — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characterdungeonhubwins.json) | [all static SQL references](../references/characterdungeonhubwins.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DungeonProgress.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonProgress.cs#L19) — `Jondo.Unity.Server.Managers.DungeonProgress.EnsureTable(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| DungeonId | INTEGER | yes | 2 | — |
| RoomMapId | INTEGER | yes | 3 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterDungeonHubWins_1 (CharacterId, DungeonId, RoomMapId) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/DungeonProgress.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonProgress.cs#L39) — `Jondo.Unity.Server.Managers.DungeonProgress.HubWins(long, Jondo.Unity.Server.Managers.DungeonManager.Dungeon)` — `FROM CharacterDungeonHubWins`
- WRITE — [Jondo.Unity.Server/Managers/DungeonProgress.cs:64](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonProgress.cs#L64) — `Jondo.Unity.Server.Managers.DungeonProgress.SetHubWin(long, Jondo.Unity.Server.Managers.DungeonManager.Dungeon, long)` — `DELETE FROM CharacterDungeonHubWins`
- WRITE — [Jondo.Unity.Server/Managers/DungeonProgress.cs:65](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonProgress.cs#L65) — `Jondo.Unity.Server.Managers.DungeonProgress.SetHubWin(long, Jondo.Unity.Server.Managers.DungeonManager.Dungeon, long)` — `INSERT OR IGNORE INTO CharacterDungeonHubWins`
- DDL — [Jondo.Unity.Server/Managers/DungeonProgress.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonProgress.cs#L19) — `Jondo.Unity.Server.Managers.DungeonProgress.EnsureTable(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS CharacterDungeonHubWins`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterDungeonHubWins");
SELECT COUNT(*) FROM "CharacterDungeonHubWins";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
