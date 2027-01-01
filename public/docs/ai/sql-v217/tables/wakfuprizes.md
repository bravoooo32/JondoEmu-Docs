# WakfuPrizes — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfuprizes.json) | [all static SQL references](../references/wakfuprizes.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Prizes/PrizeHandler.cs:40](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Prizes/PrizeHandler.cs#L40) — `Jondo.Wakfu.Server.Prizes.SqlitePrizes.SqlitePrizes(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Character | INTEGER | yes | — | — |
| Origin | INTEGER | yes | — | — |
| Source | INTEGER | yes | — | — |
| Kamas | INTEGER | yes | — | — |
| Experience | INTEGER | yes | — | — |
| Items | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (7)
- READ — [Jondo.Wakfu.Server/Prizes/PrizeHandler.cs:53](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Prizes/PrizeHandler.cs#L53) — `Jondo.Wakfu.Server.Prizes.SqlitePrizes.Of(long)` — `FROM WakfuPrizes`
- WRITE — [Jondo.Wakfu.Server/Prizes/PrizeHandler.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Prizes/PrizeHandler.cs#L70) — `Jondo.Wakfu.Server.Prizes.SqlitePrizes.Inserting(Microsoft.Data.Sqlite.SqliteConnection, Jondo.Wakfu.Protocol.Messages.Prize)` — `INSERT INTO WakfuPrizes`
- WRITE — [Jondo.Wakfu.Server/Prizes/PrizeHandler.cs:120](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Prizes/PrizeHandler.cs#L120) — `Jondo.Wakfu.Server.Prizes.SqlitePrizes.Remove(long)` — `DELETE FROM WakfuPrizes`
- WRITE — [Jondo.Wakfu.Server/Prizes/PrizeHandler.cs:122](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Prizes/PrizeHandler.cs#L122) — `Jondo.Wakfu.Server.Prizes.SqlitePrizes.Leave(Jondo.Wakfu.Protocol.Messages.Prize)` — `UPDATE WakfuPrizes`
- DDL — [Jondo.Wakfu.Server/Prizes/PrizeHandler.cs:40](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Prizes/PrizeHandler.cs#L40) — `Jondo.Wakfu.Server.Prizes.SqlitePrizes.SqlitePrizes(string)` — `CREATE TABLE IF NOT EXISTS WakfuPrizes`
- DDL — [Jondo.Wakfu.Server/Prizes/PrizeHandler.cs:46](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Prizes/PrizeHandler.cs#L46) — `Jondo.Wakfu.Server.Prizes.SqlitePrizes.SqlitePrizes(string)` — `ALTER TABLE WakfuPrizes`
- MIGRATION — [Jondo.Wakfu.Server/Prizes/PrizeHandler.cs:46](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Prizes/PrizeHandler.cs#L46) — `Jondo.Wakfu.Server.Prizes.SqlitePrizes.SqlitePrizes(string)` — `ADD COLUMN {part} INTEGER NOT NULL DEFAULT 0`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuPrizes");
SELECT COUNT(*) FROM "WakfuPrizes";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
