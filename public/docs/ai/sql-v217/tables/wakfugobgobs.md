# WakfuGobgobs — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfugobgobs.json) | [all static SQL references](../references/wakfugobgobs.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Gobgobs/SqliteGobgobs.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Gobgobs/SqliteGobgobs.cs#L20) — `Jondo.Wakfu.Server.Gobgobs.SqliteGobgobs.SqliteGobgobs(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Character | INTEGER | yes | 1 | — |
| Place | INTEGER | yes | 2 | — |
| Kind | INTEGER | yes | — | — |
| Name | TEXT | yes | — | — |
| Chosen | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuGobgobs_1 (Character, Place) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Wakfu.Server/Gobgobs/SqliteGobgobs.cs:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Gobgobs/SqliteGobgobs.cs#L27) — `Jondo.Wakfu.Server.Gobgobs.SqliteGobgobs.Of(long)` — `FROM WakfuGobgobs`
- WRITE — [Jondo.Wakfu.Server/Gobgobs/SqliteGobgobs.cs:46](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Gobgobs/SqliteGobgobs.cs#L46) — `Jondo.Wakfu.Server.Gobgobs.SqliteGobgobs.Save(long, System.Collections.Generic.IReadOnlyList<Jondo.Wakfu.Server.Gobgobs.Captive>, int)` — `DELETE FROM WakfuGobgobs`
- WRITE — [Jondo.Wakfu.Server/Gobgobs/SqliteGobgobs.cs:48](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Gobgobs/SqliteGobgobs.cs#L48) — `Jondo.Wakfu.Server.Gobgobs.SqliteGobgobs.Save(long, System.Collections.Generic.IReadOnlyList<Jondo.Wakfu.Server.Gobgobs.Captive>, int)` — `INSERT INTO WakfuGobgobs`
- DDL — [Jondo.Wakfu.Server/Gobgobs/SqliteGobgobs.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Gobgobs/SqliteGobgobs.cs#L20) — `Jondo.Wakfu.Server.Gobgobs.SqliteGobgobs.SqliteGobgobs(string)` — `CREATE TABLE IF NOT EXISTS WakfuGobgobs`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuGobgobs");
SELECT COUNT(*) FROM "WakfuGobgobs";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
