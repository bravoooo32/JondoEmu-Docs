# AccountJobs — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./accountjobs.json) | [all static SQL references](../references/accountjobs.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Database/Migrations/AccountJobsPerServerMigration.cs:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/AccountJobsPerServerMigration.cs#L27) — `Jondo.Unity.Server.Database.Migrations.AccountJobsPerServerMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection, int)`
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:377](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L377) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5726](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5726) — `Jondo.Unity.Server.DatabaseManager.EnsureProgressionTables()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | yes | 1 | — |
| ServerId | INTEGER | yes | 2 | — |
| JobId | INTEGER | yes | 3 | — |
| Experience | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_AccountJobs_1 (AccountId, ServerId, JobId) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:91](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L91) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_the_jobs_and_the_bank_of_an_account()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | yes | 1 | — |
| ServerId | INTEGER | yes | 2 | — |
| JobId | INTEGER | yes | 3 | — |
| Experience | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_AccountJobs_1 (AccountId, ServerId, JobId) UNIQUE

## Static SQL read/write/migration candidates (18)
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5965](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5965) — `Jondo.Unity.Server.DatabaseManager.LoadJobExperience(long, int)` — `FROM AccountJobs`
- WRITE — [Jondo.Unity.Server/Database/Migrations/AccountJobsPerServerMigration.cs:48](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/AccountJobsPerServerMigration.cs#L48) — `Jondo.Unity.Server.Database.Migrations.AccountJobsPerServerMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection, int)` — `INSERT INTO AccountJobs`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5398](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5398) — `Jondo.Unity.Server.DatabaseManager.SaveJobExperience(long, int, int, long, bool)` — `INSERT INTO AccountJobs`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5403](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5403) — `Jondo.Unity.Server.DatabaseManager.SaveJobExperience(long, int, int, long, bool)` — `INSERT INTO AccountJobs`
- DDL — [Jondo.Unity.Server/Database/Migrations/AccountJobsPerServerMigration.cs:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/AccountJobsPerServerMigration.cs#L27) — `Jondo.Unity.Server.Database.Migrations.AccountJobsPerServerMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection, int)` — `CREATE TABLE IF NOT EXISTS AccountJobs`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:377](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L377) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS AccountJobs`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5726](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5726) — `Jondo.Unity.Server.DatabaseManager.EnsureProgressionTables()` — `CREATE TABLE IF NOT EXISTS AccountJobs`
- DDL — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:91](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L91) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_the_jobs_and_the_bank_of_an_account()` (test source; not executed) — `CREATE TABLE AccountJobs`
- WRITE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:97](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L97) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_the_jobs_and_the_bank_of_an_account()` (test source; not executed) — `INSERT INTO AccountJobs`
- READ — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:104](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L104) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_the_jobs_and_the_bank_of_an_account()` (test source; not executed) — `FROM AccountJobs`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AccountJobs");
SELECT COUNT(*) FROM "AccountJobs";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
