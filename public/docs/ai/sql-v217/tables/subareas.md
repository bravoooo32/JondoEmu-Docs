# Subareas — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./subareas.json) | [all static SQL references](../references/subareas.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Monsters | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:659](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L659) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
### Test fixture
- CREATE — [Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs:18](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs#L18) — `Jondo.Unity.Tests.World.SubareaGroupSeedTests.Only_a_subarea_without_a_single_group_is_given_some()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | — | — |
| Monsters | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Verified lifecycle notes
- PopulateMapMobs reads Id and Monsters; Monsters is parsed as a JSON list or object with an Array property. Empty/invalid rosters lead to no group in the map iteration. [Source](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1356)
- Existing MapMobs rows suppress a general reseed; changing a roster does not automatically replace existing persisted groups. [Source](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1163)

## Static SQL read/write/migration candidates (9)
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1302](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1302) — `Jondo.Unity.Server.DatabaseManager.SubareasWithoutGroups(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM Subareas`
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1356](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1356) — `Jondo.Unity.Server.DatabaseManager.PopulateMapMobs(Microsoft.Data.Sqlite.SqliteConnection, System.Collections.Generic.IReadOnlySet<int>?)` — `FROM Subareas`
- READ — [Jondo.Unity.Server/Managers/DungeonManager.cs:376](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonManager.cs#L376) — `RosterOf(long)` — `JOIN Subareas`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1245](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1245) — `Jondo.Unity.Server.DatabaseManager.EnsureMobsSeeded(Microsoft.Data.Sqlite.SqliteConnection, Jondo.Unity.Server.MapManager.CellPreload?)` — `INSERT OR REPLACE INTO Subareas`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:4554](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L4554) — `Jondo.Unity.Server.DatabaseManager.PopulateMonstersFromJSON(Microsoft.Data.Sqlite.SqliteConnection)` — `INSERT OR REPLACE INTO Subareas`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:659](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L659) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS Subareas`
- DDL — [Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs:18](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs#L18) — `Jondo.Unity.Tests.World.SubareaGroupSeedTests.Only_a_subarea_without_a_single_group_is_given_some()` (test source; not executed) — `CREATE TABLE Subareas`
- WRITE — [Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs:22](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs#L22) — `Jondo.Unity.Tests.World.SubareaGroupSeedTests.Only_a_subarea_without_a_single_group_is_given_some()` (test source; not executed) — `INSERT INTO Subareas`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Subareas");
SELECT COUNT(*) FROM "Subareas";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
