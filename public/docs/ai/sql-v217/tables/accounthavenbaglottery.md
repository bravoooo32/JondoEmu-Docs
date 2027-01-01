# AccountHavenBagLottery — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./accounthavenbaglottery.json) | [all static SQL references](../references/accounthavenbaglottery.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Gifts.cs:372](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Gifts.cs#L372) — `Jondo.Unity.Server.Managers.Gifts.EnsureTable()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | no | 1 | — |
| DrawDay | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (6)
- WRITE — [Jondo.Unity.Server/Managers/Gifts.cs:86](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Gifts.cs#L86) — `Jondo.Unity.Server.Managers.Gifts.ReleaseHavenBagLottery(long, System.DateOnly)` — `DELETE FROM AccountHavenBagLottery`
- WRITE — [Jondo.Unity.Server/Managers/Gifts.cs:102](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Gifts.cs#L102) — `Jondo.Unity.Server.Managers.Gifts.Reserve(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, long, System.DateOnly)` — `INSERT INTO AccountHavenBagLottery`
- DDL — [Jondo.Unity.Server/Managers/Gifts.cs:372](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Gifts.cs#L372) — `Jondo.Unity.Server.Managers.Gifts.EnsureTable()` — `CREATE TABLE IF NOT EXISTS AccountHavenBagLottery`
- WRITE — [Jondo.Unity.Tests/Economy/DailyLotteryTests.cs:46](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/DailyLotteryTests.cs#L46) — `Jondo.Unity.Tests.Economy.DailyLotteryTests.Two_characters_clicking_at_once_and_again_after_logging_in_get_one_prize()` (test source; not executed) — `UPDATE AccountHavenBagLottery`
- WRITE — [Jondo.Unity.Tests/Economy/DailyLotteryTests.cs:95](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/DailyLotteryTests.cs#L95) — `Jondo.Unity.Tests.Economy.DailyLotteryTests.Clean()` (test source; not executed) — `DELETE FROM AccountHavenBagLottery`
- WRITE — [Jondo.Unity.Tests/Economy/GiftTests.cs:48](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/GiftTests.cs#L48) — `Jondo.Unity.Tests.Economy.GiftTests.The_haven_bag_lottery_grants_one_gift_per_account_and_day()` (test source; not executed) — `DELETE FROM AccountHavenBagLottery`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AccountHavenBagLottery");
SELECT COUNT(*) FROM "AccountHavenBagLottery";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
