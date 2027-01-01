# Servers — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./servers.json) | [all static SQL references](../references/servers.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Name | TEXT | yes | — | — |
| Type | INTEGER | yes | — | 1 |
| Status | INTEGER | yes | — | 3 |
| Joinable | INTEGER | yes | — | 0 |
| IsDefault | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:180](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L180) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:207](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L207) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.CreateWorld()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Name | TEXT | yes | — | — |
| Type | INTEGER | yes | — | — |
| Status | INTEGER | yes | — | — |
| Joinable | INTEGER | yes | — | — |
| IsDefault | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/Sessions/ServerIdMigrationTests.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Sessions/ServerIdMigrationTests.cs#L20) — `Jondo.Unity.Tests.Sessions.ServerIdMigrationTests.World()` (test source; not executed)

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (31)
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:2086](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L2086) — `Jondo.Unity.Server.DatabaseManager.SeedServers(Microsoft.Data.Sqlite.SqliteConnection, int, bool)` — `FROM Servers`
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:2224](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L2224) — `Jondo.Unity.Server.DatabaseManager.GetServers()` — `FROM Servers`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:2110](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L2110) — `Jondo.Unity.Server.DatabaseManager.SeedServers(Microsoft.Data.Sqlite.SqliteConnection, int, bool)` — `INSERT OR IGNORE INTO Servers`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:2125](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L2125) — `Jondo.Unity.Server.DatabaseManager.SeedServers(Microsoft.Data.Sqlite.SqliteConnection, int, bool)` — `UPDATE Servers`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:2127](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L2127) — `Jondo.Unity.Server.DatabaseManager.SeedServers(Microsoft.Data.Sqlite.SqliteConnection, int, bool)` — `UPDATE Servers`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:180](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L180) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS Servers`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:201](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L201) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `ALTER TABLE Servers`
- MIGRATION — [Jondo.Unity.Server/Managers/DatabaseManager.cs:201](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L201) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `ADD COLUMN {column}`
- READ — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L70) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_characters_exchange_archives_and_pending_quotes_atomically()` (test source; not executed) — `FROM Servers`
- READ — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L71) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_characters_exchange_archives_and_pending_quotes_atomically()` (test source; not executed) — `FROM Servers`
- READ — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:112](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L112) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_the_jobs_and_the_bank_of_an_account()` (test source; not executed) — `FROM Servers`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Servers");
SELECT COUNT(*) FROM "Servers";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
