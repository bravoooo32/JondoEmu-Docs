# AllianceNotices — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./alliancenotices.json) | [all static SQL references](../references/alliancenotices.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/AllianceStore.cs:143](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L143) — `Jondo.Unity.Server.Managers.AllianceStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AllianceId | INTEGER | yes | 1 | — |
| Kind | INTEGER | yes | 2 | — |
| Text | TEXT | yes | — | '' |
| WhenS | INTEGER | yes | — | 0 |
| AuthorName | TEXT | yes | — | '' |
| AuthorId | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_AllianceNotices_1 (AllianceId, Kind) UNIQUE

## Static SQL read/write/migration candidates (5)
- READ — [Jondo.Unity.Server/Managers/AllianceStore.cs:684](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L684) — `Jondo.Unity.Server.Managers.AllianceStore.NoticeOf(Jondo.Unity.Server.Managers.AllianceStore.Alliance, int)` — `FROM AllianceNotices`
- WRITE — [Jondo.Unity.Server/Managers/AllianceStore.cs:427](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L427) — `Jondo.Unity.Server.Managers.AllianceStore.Dissolve(Microsoft.Data.Sqlite.SqliteConnection, long)` — `DELETE FROM AllianceNotices`
- WRITE — [Jondo.Unity.Server/Managers/AllianceStore.cs:698](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L698) — `Jondo.Unity.Server.Managers.AllianceStore.SetNotice(long, int, Jondo.Unity.Server.Managers.AllianceStore.Notice)` — `INSERT OR REPLACE INTO AllianceNotices`
- DDL — [Jondo.Unity.Server/Managers/AllianceStore.cs:143](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L143) — `Jondo.Unity.Server.Managers.AllianceStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS AllianceNotices`
- READ — [Jondo.Unity.Tests/World/AllianceNoticeFlowTests.cs:64](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/AllianceNoticeFlowTests.cs#L64) — `Jondo.Unity.Tests.World.AllianceNoticeFlowTests.Entry_and_join_send_current_notices_in_order_through_the_explicit_owner(bool)` (test source; not executed) — `FROM AllianceNotices`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AllianceNotices");
SELECT COUNT(*) FROM "AllianceNotices";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
