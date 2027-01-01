# WakfuLivingRares — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfulivingrares.json) | [all static SQL references](../references/wakfulivingrares.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Nations/SqliteLands.cs:74](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteLands.cs#L74) — `Jondo.Wakfu.Server.Nations.SqliteLands.SqliteLands(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| World | INTEGER | yes | — | — |
| Pack | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (5)
- READ — [Jondo.Wakfu.Server/Nations/SqliteLands.cs:133](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteLands.cs#L133) — `Jondo.Wakfu.Server.Nations.SqliteLands.Living(long)` — `FROM WakfuLivingRares`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteLands.cs:114](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteLands.cs#L114) — `Jondo.Wakfu.Server.Nations.SqliteLands.SaveLiving(long, string)` — `INSERT INTO WakfuLivingRares`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteLands.cs:124](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteLands.cs#L124) — `Jondo.Wakfu.Server.Nations.SqliteLands.RemoveLiving(long)` — `DELETE FROM WakfuLivingRares`
- DDL — [Jondo.Wakfu.Server/Nations/SqliteLands.cs:74](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteLands.cs#L74) — `Jondo.Wakfu.Server.Nations.SqliteLands.SqliteLands(string)` — `CREATE TABLE IF NOT EXISTS WakfuLivingRares`
- INDEX — [Jondo.Wakfu.Server/Nations/SqliteLands.cs:75](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteLands.cs#L75) — `Jondo.Wakfu.Server.Nations.SqliteLands.SqliteLands(string)` — `CREATE INDEX IF NOT EXISTS WakfuLivingWorld ON WakfuLivingRares(World)`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuLivingRares");
SELECT COUNT(*) FROM "WakfuLivingRares";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
