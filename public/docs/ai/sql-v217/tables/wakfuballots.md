# WakfuBallots — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfuballots.json) | [all static SQL references](../references/wakfuballots.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:106](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L106) — `Jondo.Wakfu.Server.Nations.SqliteNations.SqliteNations(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Nation | INTEGER | yes | 1 | — |
| Election | INTEGER | yes | 2 | — |
| Account | INTEGER | yes | 3 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuBallots_1 (Nation, Election, Account) UNIQUE

## Static SQL read/write/migration candidates (5)
- READ — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:228](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L228) — `JOIN WakfuBallots`
- READ — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:238](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L238) — `Jondo.Wakfu.Server.Nations.SqliteNations.BallotOf(int, System.DateTimeOffset, long)` — `FROM WakfuBallots`
- READ — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:262](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L262) — `Jondo.Wakfu.Server.Nations.SqliteNations.Review(int, long, int, System.DateTimeOffset)` — `JOIN WakfuBallots`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:174](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L174) — `Jondo.Wakfu.Server.Nations.SqliteNations.Vote(int, System.DateTimeOffset, long, long)` — `INSERT OR IGNORE INTO WakfuBallots`
- DDL — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:106](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L106) — `Jondo.Wakfu.Server.Nations.SqliteNations.SqliteNations(string)` — `CREATE TABLE IF NOT EXISTS WakfuBallots`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuBallots");
SELECT COUNT(*) FROM "WakfuBallots";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
