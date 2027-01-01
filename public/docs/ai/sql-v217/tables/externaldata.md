# ExternalData — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **test-only**. [JSON](./externaldata.json) | [all static SQL references](../references/externaldata.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:217](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L217) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.CreateWorld()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| server_id | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (3)
- WRITE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:145](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L145) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Unknown_server_scoped_data_and_corrupt_archives_abort_without_partial_migration()` (test source; not executed) — `INSERT INTO ExternalData`
- WRITE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:147](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L147) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Unknown_server_scoped_data_and_corrupt_archives_abort_without_partial_migration()` (test source; not executed) — `DELETE FROM ExternalData`
- DDL — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:217](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L217) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.CreateWorld()` (test source; not executed) — `CREATE TABLE ExternalData`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("ExternalData");
SELECT COUNT(*) FROM "ExternalData";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
