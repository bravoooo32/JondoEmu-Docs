# BakSales — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./baksales.json) | [all static SQL references](../references/baksales.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:110](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L110) — `Jondo.Unity.Server.Managers.BakExchangeStore.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| BidId | INTEGER | yes | — | — |
| AccountId | INTEGER | yes | — | — |
| SellerAccountId | INTEGER | yes | — | — |
| ServerId | INTEGER | yes | — | — |
| Ogrines | INTEGER | yes | — | — |
| Kamas | INTEGER | yes | — | — |
| CreatedUtc | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:214](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L214) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.CreateWorld()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| ServerId | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (14)
- READ — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:209](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L209) — `Jondo.Unity.Server.Managers.BakExchangeStore.Rates(long)` — `FROM BakSales`
- READ — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:213](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L213) — `Jondo.Unity.Server.Managers.BakExchangeStore.Rates(long)` — `FROM BakSales`
- READ — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:235](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L235) — `Jondo.Unity.Server.Managers.BakExchangeStore.History(long, int)` — `FROM BakSales`
- WRITE — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:567](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L567) — `Jondo.Unity.Server.Managers.BakExchangeStore.Buy(long, long, bool, long, long, long, long)` — `INSERT INTO BakSales`
- DDL — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:110](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L110) — `Jondo.Unity.Server.Managers.BakExchangeStore.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS BakSales`
- INDEX — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:117](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L117) — `Jondo.Unity.Server.Managers.BakExchangeStore.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE INDEX IF NOT EXISTS IX_BakSales_ServerTime ON BakSales(ServerId,CreatedUtc)`
- WRITE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:35](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L35) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_characters_exchange_archives_and_pending_quotes_atomically()` (test source; not executed) — `INSERT INTO BakSales`
- DDL — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:214](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L214) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.CreateWorld()` (test source; not executed) — `CREATE TABLE BakSales`
- READ — [Jondo.Unity.Tests/Economy/BakExchangeTests.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/BakExchangeTests.cs#L88) — `Jondo.Unity.Tests.Economy.BakExchangeTests.Player_funded_bid_matching_deducts_escrow_exactly_once_and_credits_linked_ogrines()` (test source; not executed) — `FROM BakSales`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("BakSales");
SELECT COUNT(*) FROM "BakSales";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
