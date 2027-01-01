# WakfuRanches — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfuranches.json) | [all static SQL references](../references/wakfuranches.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Homes/Ranch.cs:102](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Homes/Ranch.cs#L102) — `Jondo.Wakfu.Server.Homes.SqliteRanches.SqliteRanches(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Account | INTEGER | no | 1 | — |
| Data | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Wakfu.Server/Homes/Ranch.cs:110](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Homes/Ranch.cs#L110) — `Jondo.Wakfu.Server.Homes.SqliteRanches.Of(long)` — `FROM WakfuRanches`
- WRITE — [Jondo.Wakfu.Server/Homes/Ranch.cs:119](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Homes/Ranch.cs#L119) — `Jondo.Wakfu.Server.Homes.SqliteRanches.Save(Jondo.Wakfu.Server.Homes.RanchBook)` — `INSERT OR REPLACE INTO WakfuRanches`
- DDL — [Jondo.Wakfu.Server/Homes/Ranch.cs:102](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Homes/Ranch.cs#L102) — `Jondo.Wakfu.Server.Homes.SqliteRanches.SqliteRanches(string)` — `CREATE TABLE IF NOT EXISTS WakfuRanches`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuRanches");
SELECT COUNT(*) FROM "WakfuRanches";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
