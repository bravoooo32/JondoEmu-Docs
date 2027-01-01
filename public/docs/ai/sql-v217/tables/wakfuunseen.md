# WakfuUnseen — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfuunseen.json) | [all static SQL references](../references/wakfuunseen.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Looks/SqliteLooks.cs:53](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Looks/SqliteLooks.cs#L53) — `Jondo.Wakfu.Server.Looks.SqliteLooks.SqliteLooks(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Account | INTEGER | yes | 1 | — |
| Lesson | INTEGER | yes | 2 | — |
| Id | INTEGER | yes | 3 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuUnseen_1 (Account, Lesson, Id) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Wakfu.Server/Looks/SqliteLooks.cs:66](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Looks/SqliteLooks.cs#L66) — `Jondo.Wakfu.Server.Looks.SqliteLooks.Unseen(long)` — `FROM WakfuUnseen`
- WRITE — [Jondo.Wakfu.Server/Looks/SqliteLooks.cs:68](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Looks/SqliteLooks.cs#L68) — `Jondo.Wakfu.Server.Looks.SqliteLooks.MarkUnseen(long, Jondo.Wakfu.Server.Looks.Lesson, int)` — `INSERT OR IGNORE INTO WakfuUnseen`
- WRITE — [Jondo.Wakfu.Server/Looks/SqliteLooks.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Looks/SqliteLooks.cs#L70) — `Jondo.Wakfu.Server.Looks.SqliteLooks.MarkSeen(long, Jondo.Wakfu.Server.Looks.Lesson, int)` — `DELETE FROM WakfuUnseen`
- DDL — [Jondo.Wakfu.Server/Looks/SqliteLooks.cs:53](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Looks/SqliteLooks.cs#L53) — `Jondo.Wakfu.Server.Looks.SqliteLooks.SqliteLooks(string)` — `CREATE TABLE IF NOT EXISTS WakfuUnseen`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuUnseen");
SELECT COUNT(*) FROM "WakfuUnseen";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
