# CharacterDungeonProgress — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characterdungeonprogress.json) | [all static SQL references](../references/characterdungeonprogress.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DungeonProgress.cs:13](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonProgress.cs#L13) — `Jondo.Unity.Server.Managers.DungeonProgress.EnsureTable(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| DungeonId | INTEGER | yes | 2 | — |
| RoomMapId | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterDungeonProgress_1 (CharacterId, DungeonId) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/DungeonProgress.cs:90](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonProgress.cs#L90) — `Jondo.Unity.Server.Managers.DungeonProgress.SavedRoom(long, Jondo.Unity.Server.Managers.DungeonManager.Dungeon)` — `FROM CharacterDungeonProgress`
- WRITE — [Jondo.Unity.Server/Managers/DungeonProgress.cs:113](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonProgress.cs#L113) — `Jondo.Unity.Server.Managers.DungeonProgress.SetRoom(long, Jondo.Unity.Server.Managers.DungeonManager.Dungeon, long)` — `DELETE FROM CharacterDungeonProgress`
- WRITE — [Jondo.Unity.Server/Managers/DungeonProgress.cs:114](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonProgress.cs#L114) — `Jondo.Unity.Server.Managers.DungeonProgress.SetRoom(long, Jondo.Unity.Server.Managers.DungeonManager.Dungeon, long)` — `INSERT INTO CharacterDungeonProgress`
- DDL — [Jondo.Unity.Server/Managers/DungeonProgress.cs:13](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonProgress.cs#L13) — `Jondo.Unity.Server.Managers.DungeonProgress.EnsureTable(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS CharacterDungeonProgress`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterDungeonProgress");
SELECT COUNT(*) FROM "CharacterDungeonProgress";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
