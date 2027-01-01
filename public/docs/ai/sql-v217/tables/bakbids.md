# BakBids — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./bakbids.json) | [all static SQL references](../references/bakbids.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:97](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L97) — `Jondo.Unity.Server.Managers.BakExchangeStore.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| ServerId | INTEGER | yes | — | — |
| SellOgrines | INTEGER | yes | — | — |
| OriginalOgrines | INTEGER | yes | — | — |
| RemainingOgrines | INTEGER | yes | — | — |
| Rate | INTEGER | yes | — | — |
| Status | TEXT | yes | — | — |
| CreatedUtc | INTEGER | yes | — | — |
| UpdatedUtc | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:213](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L213) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.CreateWorld()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| ServerId | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (18)
- READ — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:179](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L179) — `Jondo.Unity.Server.Managers.BakExchangeStore.Offers(long, bool)` — `FROM BakBids`
- READ — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:200](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L200) — `Jondo.Unity.Server.Managers.BakExchangeStore.Rates(long)` — `FROM BakBids`
- READ — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:204](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L204) — `Jondo.Unity.Server.Managers.BakExchangeStore.Rates(long)` — `FROM BakBids`
- WRITE — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:452](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L452) — `Jondo.Unity.Server.Managers.BakExchangeStore.CreateBid(long, long, bool, long, long, long, long)` — `INSERT INTO BakBids`
- WRITE — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:482](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L482) — `Jondo.Unity.Server.Managers.BakExchangeStore.CancelBid(long, long, bool?)` — `UPDATE BakBids`
- WRITE — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:556](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L556) — `Jondo.Unity.Server.Managers.BakExchangeStore.Buy(long, long, bool, long, long, long, long)` — `UPDATE BakBids`
- DDL — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:97](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L97) — `Jondo.Unity.Server.Managers.BakExchangeStore.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS BakBids`
- INDEX — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:106](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L106) — `Jondo.Unity.Server.Managers.BakExchangeStore.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE UNIQUE INDEX IF NOT EXISTS IX_BakBids_OneActive ON BakBids(AccountId,ServerId,SellOgrines)`
- INDEX — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:108](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L108) — `Jondo.Unity.Server.Managers.BakExchangeStore.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE INDEX IF NOT EXISTS IX_BakBids_Market ON BakBids(ServerId,SellOgrines,Status,Rate,CreatedUtc)`
- WRITE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L34) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_characters_exchange_archives_and_pending_quotes_atomically()` (test source; not executed) — `INSERT INTO BakBids`
- DDL — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:213](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L213) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.CreateWorld()` (test source; not executed) — `CREATE TABLE BakBids`
- READ — [Jondo.Unity.Tests/Economy/BakExchangeTests.cs:200](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/BakExchangeTests.cs#L200) — `Jondo.Unity.Tests.Economy.BakExchangeTests.Http_routes_are_authenticated_account_bound_and_show_real_private_rates()` (test source; not executed) — `FROM BakBids`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("BakBids");
SELECT COUNT(*) FROM "BakBids";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
