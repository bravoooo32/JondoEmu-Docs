# CharacterJobs — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./characterjobs.json) | [all static SQL references](../references/characterjobs.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| JobId | INTEGER | yes | 2 | — |
| Experience | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterJobs_1 (CharacterId, JobId) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:371](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L371) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
### Test fixture
- CREATE — [Jondo.Unity.Tests/Combat/EpicModeTests.cs:277](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/EpicModeTests.cs#L277) — `Jondo.Unity.Tests.Combat.EpicModeTests.Starting_again_takes_what_he_carries_and_leaves_the_rest()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| JobId | INTEGER | no | 2 | — |
| Experience | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterJobs_1 (CharacterId, JobId) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Tests/Economy/AccountJobsPerServerTests.cs:24](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/AccountJobsPerServerTests.cs#L24) — `Jondo.Unity.Tests.Economy.AccountJobsPerServerTests.Migration_merges_highest_experience_per_account_and_server_and_runs_once()` (test source; not executed)

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (9)
- READ — [Jondo.Unity.Server/Database/Migrations/AccountJobsPerServerMigration.cs:50](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/AccountJobsPerServerMigration.cs#L50) — `Jondo.Unity.Server.Database.Migrations.AccountJobsPerServerMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection, int)` — `FROM CharacterJobs`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:371](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L371) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS CharacterJobs`
- DDL — [Jondo.Unity.Tests/Combat/EpicModeTests.cs:277](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/EpicModeTests.cs#L277) — `Jondo.Unity.Tests.Combat.EpicModeTests.Starting_again_takes_what_he_carries_and_leaves_the_rest()` (test source; not executed) — `CREATE TABLE IF NOT EXISTS CharacterJobs`
- WRITE — [Jondo.Unity.Tests/Combat/EpicModeTests.cs:278](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/EpicModeTests.cs#L278) — `Jondo.Unity.Tests.Combat.EpicModeTests.Starting_again_takes_what_he_carries_and_leaves_the_rest()` (test source; not executed) — `INSERT OR REPLACE INTO CharacterJobs`
- READ — [Jondo.Unity.Tests/Combat/EpicModeTests.cs:309](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/EpicModeTests.cs#L309) — `Jondo.Unity.Tests.Combat.EpicModeTests.Starting_again_takes_what_he_carries_and_leaves_the_rest()` (test source; not executed) — `FROM CharacterJobs`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterJobs");
SELECT COUNT(*) FROM "CharacterJobs";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
