# WakfuOpinions — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfuopinions.json) | [all static SQL references](../references/wakfuopinions.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:111](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L111) — `Jondo.Wakfu.Server.Nations.SqliteNations.SqliteNations(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Nation | INTEGER | yes | 1 | — |
| Character | INTEGER | yes | 2 | — |
| Opinion | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuOpinions_1 (Nation, Character) UNIQUE

## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:229](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L229) — `JOIN WakfuOpinions`
- READ — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:238](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L238) — `Jondo.Wakfu.Server.Nations.SqliteNations.BallotOf(int, System.DateTimeOffset, long)` — `FROM WakfuOpinions`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:189](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L189) — `Jondo.Wakfu.Server.Nations.SqliteNations.Govern(int, Jondo.Wakfu.Server.Nations.InOffice?)` — `DELETE FROM WakfuOpinions`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:261](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L261) — `Jondo.Wakfu.Server.Nations.SqliteNations.Review(int, long, int, System.DateTimeOffset)` — `INSERT OR REPLACE INTO WakfuOpinions`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:278](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L278) — `Jondo.Wakfu.Server.Nations.SqliteNations.Review(int, long, int, System.DateTimeOffset)` — `DELETE FROM WakfuOpinions`
- DDL — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:111](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L111) — `Jondo.Wakfu.Server.Nations.SqliteNations.SqliteNations(string)` — `CREATE TABLE IF NOT EXISTS WakfuOpinions`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuOpinions");
SELECT COUNT(*) FROM "WakfuOpinions";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
