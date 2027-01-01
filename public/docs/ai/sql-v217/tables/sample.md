# Sample — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **test-only**. [JSON](./sample.json) | [all static SQL references](../references/sample.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Test fixture
- CREATE — [Jondo.Unity.Tests/Security/DatabaseBackupsTests.cs:128](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Security/DatabaseBackupsTests.cs#L128) — `Jondo.Unity.Tests.Security.DatabaseBackupsTests.Committed_wal_pages_are_present_in_the_snapshot()` (test source; not executed)
- CREATE — [Jondo.Unity.Tests/Security/DatabaseBackupsTests.cs:182](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Security/DatabaseBackupsTests.cs#L182) — `Jondo.Unity.Tests.Security.DatabaseBackupsTests.CreateDatabase(string, string, string)` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Value | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Unity.Tests/Security/DatabaseBackupsTests.cs:45](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Security/DatabaseBackupsTests.cs#L45) — `Jondo.Unity.Tests.Security.DatabaseBackupsTests.A_backup_set_is_consistent_and_carries_a_manifest()` (test source; not executed) — `FROM Sample`
- WRITE — [Jondo.Unity.Tests/Security/DatabaseBackupsTests.cs:66](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Security/DatabaseBackupsTests.cs#L66) — `Jondo.Unity.Tests.Security.DatabaseBackupsTests.A_backup_waits_for_a_write_in_progress()` (test source; not executed) — `UPDATE Sample`
- READ — [Jondo.Unity.Tests/Security/DatabaseBackupsTests.cs:76](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Security/DatabaseBackupsTests.cs#L76) — `Jondo.Unity.Tests.Security.DatabaseBackupsTests.A_backup_waits_for_a_write_in_progress()` (test source; not executed) — `FROM Sample`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Sample");
SELECT COUNT(*) FROM "Sample";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
