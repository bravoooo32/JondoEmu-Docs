# WakfuOgrest — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfuogrest.json) | [all static SQL references](../references/wakfuogrest.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:16](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L16) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.SqliteFeats(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Day | INTEGER | yes | 1 | — |
| Character | INTEGER | yes | 2 | — |
| Score | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuOgrest_1 (Day, Character) UNIQUE

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Wakfu.Server/Ladders/SqliteFeats.Ogrest.cs:29](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.Ogrest.cs#L29) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.Progrest(System.DateTimeOffset)` — `FROM WakfuOgrest`
- WRITE — [Jondo.Wakfu.Server/Ladders/SqliteFeats.Ogrest.cs:15](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.Ogrest.cs#L15) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.RecordScores(Microsoft.Data.Sqlite.SqliteConnection, long[], long, System.DateTimeOffset)` — `INSERT INTO WakfuOgrest`
- DDL — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:16](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L16) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.SqliteFeats(string)` — `CREATE TABLE IF NOT EXISTS WakfuOgrest`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuOgrest");
SELECT COUNT(*) FROM "WakfuOgrest";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
