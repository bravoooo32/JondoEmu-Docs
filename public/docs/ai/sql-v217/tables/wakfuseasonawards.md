# WakfuSeasonAwards — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfuseasonawards.json) | [all static SQL references](../references/wakfuseasonawards.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:21](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L21) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.SqliteFeats(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Character | INTEGER | yes | 1 | — |
| Dungeon | INTEGER | yes | 2 | — |
| Month | INTEGER | yes | 3 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuSeasonAwards_1 (Character, Dungeon, Month) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:119](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L119) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.Unpaid(long, System.DateTimeOffset)` — `FROM WakfuSeasonAwards`
- READ — [Jondo.Wakfu.Server/Prizes/PrizeHandler.cs:76](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Prizes/PrizeHandler.cs#L76) — `Jondo.Wakfu.Server.Prizes.SqlitePrizes.HasSeason(long, int, System.DateOnly)` — `FROM WakfuSeasonAwards`
- WRITE — [Jondo.Wakfu.Server/Prizes/PrizeHandler.cs:104](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Prizes/PrizeHandler.cs#L104) — `Jondo.Wakfu.Server.Prizes.SqlitePrizes.GrantSeason(Jondo.Wakfu.Protocol.Messages.Prize, System.DateOnly)` — `INSERT OR IGNORE INTO WakfuSeasonAwards`
- DDL — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:21](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L21) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.SqliteFeats(string)` — `CREATE TABLE IF NOT EXISTS WakfuSeasonAwards`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuSeasonAwards");
SELECT COUNT(*) FROM "WakfuSeasonAwards";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
