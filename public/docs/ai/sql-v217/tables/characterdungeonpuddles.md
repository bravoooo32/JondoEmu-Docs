# CharacterDungeonPuddles — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characterdungeonpuddles.json) | [all static SQL references](../references/characterdungeonpuddles.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DungeonPuddles.cs:29](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonPuddles.cs#L29) — `Jondo.Unity.Server.Managers.DungeonPuddles.EnsureTable(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| DungeonId | INTEGER | yes | 2 | — |
| RoomMapId | INTEGER | yes | 3 | — |
| Colour | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterDungeonPuddles_1 (CharacterId, DungeonId, RoomMapId) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/DungeonPuddles.cs:115](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonPuddles.cs#L115) — `Jondo.Unity.Server.Managers.DungeonPuddles.Of(long, Jondo.Unity.Server.Managers.DungeonManager.Dungeon)` — `FROM CharacterDungeonPuddles`
- WRITE — [Jondo.Unity.Server/Managers/DungeonPuddles.cs:131](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonPuddles.cs#L131) — `Jondo.Unity.Server.Managers.DungeonPuddles.Record(long, Jondo.Unity.Server.Managers.DungeonManager.Dungeon, long, int)` — `INSERT INTO CharacterDungeonPuddles`
- WRITE — [Jondo.Unity.Server/Managers/DungeonPuddles.cs:139](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonPuddles.cs#L139) — `Jondo.Unity.Server.Managers.DungeonPuddles.Forget(long, Jondo.Unity.Server.Managers.DungeonManager.Dungeon)` — `DELETE FROM CharacterDungeonPuddles`
- DDL — [Jondo.Unity.Server/Managers/DungeonPuddles.cs:29](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonPuddles.cs#L29) — `Jondo.Unity.Server.Managers.DungeonPuddles.EnsureTable(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS CharacterDungeonPuddles`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterDungeonPuddles");
SELECT COUNT(*) FROM "CharacterDungeonPuddles";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
