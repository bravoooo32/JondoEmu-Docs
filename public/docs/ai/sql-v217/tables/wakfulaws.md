# WakfuLaws — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfulaws.json) | [all static SQL references](../references/wakfulaws.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:108](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L108) — `Jondo.Wakfu.Server.Nations.SqliteNations.SqliteNations(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Nation | INTEGER | no | 1 | — |
| Laws | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (6)
- READ — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:193](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L193) — `Jondo.Wakfu.Server.Nations.SqliteNations.Laws(int)` — `FROM WakfuLaws`
- READ — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:313](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L313) — `Jondo.Wakfu.Server.Nations.SqliteNations.LawsOfElection(int)` — `FROM WakfuLaws`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:310](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L310) — `Jondo.Wakfu.Server.Nations.SqliteNations.SetLaws(int, System.Collections.Generic.IReadOnlyCollection<long>, System.DateTimeOffset)` — `INSERT OR REPLACE INTO WakfuLaws`
- DDL — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:108](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L108) — `Jondo.Wakfu.Server.Nations.SqliteNations.SqliteNations(string)` — `CREATE TABLE IF NOT EXISTS WakfuLaws`
- DDL — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:117](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L117) — `Jondo.Wakfu.Server.Nations.SqliteNations.SqliteNations(string)` — `ALTER TABLE WakfuLaws`
- MIGRATION — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:117](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L117) — `Jondo.Wakfu.Server.Nations.SqliteNations.SqliteNations(string)` — `ADD Election INTEGER NOT NULL DEFAULT 0`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuLaws");
SELECT COUNT(*) FROM "WakfuLaws";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
