# WakfuLessons — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfulessons.json) | [all static SQL references](../references/wakfulessons.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Looks/SqliteLooks.cs:52](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Looks/SqliteLooks.cs#L52) — `Jondo.Wakfu.Server.Looks.SqliteLooks.SqliteLooks(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Account | INTEGER | yes | 1 | — |
| Lesson | INTEGER | yes | 2 | — |
| Id | INTEGER | yes | 3 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuLessons_1 (Account, Lesson, Id) UNIQUE

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Wakfu.Server/Looks/SqliteLooks.cs:60](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Looks/SqliteLooks.cs#L60) — `Jondo.Wakfu.Server.Looks.SqliteLooks.Learnt(long, Jondo.Wakfu.Server.Looks.Lesson)` — `FROM WakfuLessons`
- WRITE — [Jondo.Wakfu.Server/Looks/SqliteLooks.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Looks/SqliteLooks.cs#L63) — `Jondo.Wakfu.Server.Looks.SqliteLooks.Learn(long, Jondo.Wakfu.Server.Looks.Lesson, int)` — `INSERT OR IGNORE INTO WakfuLessons`
- DDL — [Jondo.Wakfu.Server/Looks/SqliteLooks.cs:52](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Looks/SqliteLooks.cs#L52) — `Jondo.Wakfu.Server.Looks.SqliteLooks.SqliteLooks(string)` — `CREATE TABLE IF NOT EXISTS WakfuLessons`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuLessons");
SELECT COUNT(*) FROM "WakfuLessons";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
