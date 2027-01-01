# SubAreaTemplates — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./subareatemplates.json) | [all static SQL references](../references/subareatemplates.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| AreaId | INTEGER | no | — | — |
| Data | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Test fixture
- CREATE — [Jondo.Unity.Tests/World/DungeonCompositionTests.cs:79](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/DungeonCompositionTests.cs#L79) — `Jondo.Unity.Tests.World.DungeonCompositionTests.Evolutive_subareas_come_from_the_client_data_and_a_3_6_world_has_none()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Data | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Unity.Server/Managers/AdventureMode.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AdventureMode.cs#L63) — `Jondo.Unity.Server.Managers.AdventureMode.ReadEvolutive(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM SubAreaTemplates`
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:6852](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L6852) — `Jondo.Unity.Server.DatabaseManager.GetSubAreaName(int)` — `FROM SubAreaTemplates`
- READ — [Jondo.Unity.Server/Managers/Interactives.cs:322](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Interactives.cs#L322) — `Jondo.Unity.Server.Managers.Interactives.LoadSubAreaLevels()` — `FROM SubAreaTemplates`
- DDL — [Jondo.Unity.Tests/World/DungeonCompositionTests.cs:79](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/DungeonCompositionTests.cs#L79) — `Jondo.Unity.Tests.World.DungeonCompositionTests.Evolutive_subareas_come_from_the_client_data_and_a_3_6_world_has_none()` (test source; not executed) — `CREATE TABLE SubAreaTemplates`
- WRITE — [Jondo.Unity.Tests/World/DungeonCompositionTests.cs:80](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/DungeonCompositionTests.cs#L80) — `Jondo.Unity.Tests.World.DungeonCompositionTests.Evolutive_subareas_come_from_the_client_data_and_a_3_6_world_has_none()` (test source; not executed) — `INSERT INTO SubAreaTemplates`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("SubAreaTemplates");
SELECT COUNT(*) FROM "SubAreaTemplates";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
