# WakfuCitizens — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfucitizens.json) | [all static SQL references](../references/wakfucitizens.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:104](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L104) — `Jondo.Wakfu.Server.Nations.SqliteNations.SqliteNations(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Character | INTEGER | yes | 1 | — |
| Nation | INTEGER | yes | 2 | — |
| Score | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuCitizens_1 (Character, Nation) UNIQUE

## Static SQL read/write/migration candidates (6)
- READ — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:157](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L157) — `Jondo.Wakfu.Server.Nations.SqliteNations.ScoresOf(long)` — `FROM WakfuCitizens`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:160](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L160) — `Jondo.Wakfu.Server.Nations.SqliteNations.AddScore(long, int, int)` — `INSERT INTO WakfuCitizens`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:274](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L274) — `Jondo.Wakfu.Server.Nations.SqliteNations.Review(int, long, int, System.DateTimeOffset)` — `UPDATE WakfuCitizens`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:291](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L291) — `Jondo.Wakfu.Server.Nations.SqliteNations.Leave(int, long)` — `DELETE FROM WakfuCitizens`
- DDL — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:104](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L104) — `Jondo.Wakfu.Server.Nations.SqliteNations.SqliteNations(string)` — `CREATE TABLE IF NOT EXISTS WakfuCitizens`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuCitizens");
SELECT COUNT(*) FROM "WakfuCitizens";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
