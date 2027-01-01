# DungeonRooms — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./dungeonrooms.json) | [all static SQL references](../references/dungeonrooms.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| DungeonId | INTEGER | yes | 1 | — |
| Position | INTEGER | yes | 2 | — |
| MapId | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: idx_dungeon_rooms_map (MapId); sqlite_autoindex_DungeonRooms_1 (DungeonId, Position) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:617](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L617) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (6)
- READ — [Jondo.Unity.Server/Managers/MobSpawnManager.cs:89](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L89) — `Jondo.Unity.Server.Managers.MobSpawnManager.MapasSinMonstruos(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM DungeonRooms`
- READ — [Jondo.Unity.Server/Managers/MobSpawnManager.cs:183](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L183) — `Jondo.Unity.Server.Managers.MobSpawnManager.MapasSinMonstruos(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM DungeonRooms`
- WRITE — [Jondo.Unity.Server/Managers/DungeonManager.cs:1304](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonManager.cs#L1304) — `Jondo.Unity.Server.Managers.DungeonManager.Store()` — `DELETE FROM DungeonRooms`
- WRITE — [Jondo.Unity.Server/Managers/DungeonManager.cs:1312](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonManager.cs#L1312) — `Jondo.Unity.Server.Managers.DungeonManager.Store()` — `INSERT INTO DungeonRooms`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:617](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L617) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS DungeonRooms`
- INDEX — [Jondo.Unity.Server/Managers/DatabaseManager.cs:623](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L623) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE INDEX IF NOT EXISTS idx_dungeon_rooms_map ON DungeonRooms(MapId)`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("DungeonRooms");
SELECT COUNT(*) FROM "DungeonRooms";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
