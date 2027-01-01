# MapSubareas — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./mapsubareas.json) | [all static SQL references](../references/mapsubareas.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| MapId | INTEGER | no | 1 | — |
| SubAreaId | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:663](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L663) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
### Test fixture
- CREATE — [Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs#L19) — `Jondo.Unity.Tests.World.SubareaGroupSeedTests.Only_a_subarea_without_a_single_group_is_given_some()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| MapId | INTEGER | no | — | — |
| SubAreaId | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Verified lifecycle notes
- PopulateMapMobs builds the MapId → SubAreaId lookup here, then uses Subareas.Monsters to choose eligible candidates. A wrong map assignment therefore changes the roster used for seeding. [Source](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1382)

## Static SQL read/write/migration candidates (13)
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1302](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1302) — `Jondo.Unity.Server.DatabaseManager.SubareasWithoutGroups(Microsoft.Data.Sqlite.SqliteConnection)` — `JOIN MapSubareas`
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1305](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1305) — `Jondo.Unity.Server.DatabaseManager.SubareasWithoutGroups(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM MapSubareas`
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1382](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1382) — `Jondo.Unity.Server.DatabaseManager.PopulateMapMobs(Microsoft.Data.Sqlite.SqliteConnection, System.Collections.Generic.IReadOnlySet<int>?)` — `FROM MapSubareas`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1268](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1268) — `Jondo.Unity.Server.DatabaseManager.EnsureMobsSeeded(Microsoft.Data.Sqlite.SqliteConnection, Jondo.Unity.Server.MapManager.CellPreload?)` — `INSERT OR REPLACE INTO MapSubareas`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:4581](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L4581) — `Jondo.Unity.Server.DatabaseManager.PopulateMonstersFromJSON(Microsoft.Data.Sqlite.SqliteConnection)` — `INSERT OR REPLACE INTO MapSubareas`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:663](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L663) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS MapSubareas`
- INDEX — [Jondo.Unity.Server/Managers/DatabaseManager.cs:669](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L669) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE INDEX IF NOT EXISTS IX_MapSubareas_SubAreaId ON MapSubareas(SubAreaId)`
- DDL — [Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs#L19) — `Jondo.Unity.Tests.World.SubareaGroupSeedTests.Only_a_subarea_without_a_single_group_is_given_some()` (test source; not executed) — `CREATE TABLE MapSubareas`
- WRITE — [Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs#L23) — `Jondo.Unity.Tests.World.SubareaGroupSeedTests.Only_a_subarea_without_a_single_group_is_given_some()` (test source; not executed) — `INSERT INTO MapSubareas`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("MapSubareas");
SELECT COUNT(*) FROM "MapSubareas";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
