# WakfuChestFeats — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfuchestfeats.json) | [all static SQL references](../references/wakfuchestfeats.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L23) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.SqliteFeats(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Feat | INTEGER | yes | 1 | — |
| Account | INTEGER | yes | 2 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuChestFeats_1 (Feat, Account) UNIQUE

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:51](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L51) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.Uncounted(long)` — `FROM WakfuChestFeats`
- WRITE — [Jondo.Wakfu.Server/Prizes/PrizeHandler.cs:84](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Prizes/PrizeHandler.cs#L84) — `Jondo.Wakfu.Server.Prizes.SqlitePrizes.GrantChests(long, long, System.Collections.Generic.IReadOnlyList<Jondo.Wakfu.Protocol.Messages.Prize>)` — `INSERT OR IGNORE INTO WakfuChestFeats`
- DDL — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L23) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.SqliteFeats(string)` — `CREATE TABLE IF NOT EXISTS WakfuChestFeats`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuChestFeats");
SELECT COUNT(*) FROM "WakfuChestFeats";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
