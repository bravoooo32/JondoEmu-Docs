# WakfuRareTimers — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfuraretimers.json) | [all static SQL references](../references/wakfuraretimers.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Nations/SqliteLands.cs:76](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteLands.cs#L76) — `Jondo.Wakfu.Server.Nations.SqliteLands.SqliteLands(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Protector | INTEGER | yes | 1 | — |
| Breed | INTEGER | yes | 2 | — |
| NextUtc | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuRareTimers_1 (Protector, Breed) UNIQUE

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Wakfu.Server/Nations/SqliteLands.cs:101](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteLands.cs#L101) — `Jondo.Wakfu.Server.Nations.SqliteLands.RareTimers(int)` — `FROM WakfuRareTimers`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteLands.cs:146](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteLands.cs#L146) — `Jondo.Wakfu.Server.Nations.SqliteLands.RecordRare(int, int, System.DateTimeOffset)` — `INSERT INTO WakfuRareTimers`
- DDL — [Jondo.Wakfu.Server/Nations/SqliteLands.cs:76](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteLands.cs#L76) — `Jondo.Wakfu.Server.Nations.SqliteLands.SqliteLands(string)` — `CREATE TABLE IF NOT EXISTS WakfuRareTimers`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuRareTimers");
SELECT COUNT(*) FROM "WakfuRareTimers";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
