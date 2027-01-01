# BakBuyReceipts — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./bakbuyreceipts.json) | [all static SQL references](../references/bakbuyreceipts.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:119](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L119) — `Jondo.Unity.Server.Managers.BakExchangeStore.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | yes | 1 | — |
| ServerId | INTEGER | yes | 2 | — |
| Side | INTEGER | yes | 3 | — |
| Ogrines | INTEGER | yes | 4 | — |
| Kamas | INTEGER | yes | 5 | — |
| Rate | INTEGER | yes | 6 | — |
| CreatedUtc | INTEGER | yes | — | — |
| Receipt | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_BakBuyReceipts_1 (AccountId, ServerId, Side, Ogrines, Kamas, Rate) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:215](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L215) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.CreateWorld()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| ServerId | INTEGER | no | — | — |
| Receipt | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (11)
- READ — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:41](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L41) — `Jondo.Unity.Server.Managers.BakExchangeStore.MigrateServerReceipts(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, int, int)` — `FROM BakBuyReceipts`
- READ — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:502](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L502) — `Jondo.Unity.Server.Managers.BakExchangeStore.Buy(long, long, bool, long, long, long, long)` — `FROM BakBuyReceipts`
- WRITE — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:60](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L60) — `Jondo.Unity.Server.Managers.BakExchangeStore.MigrateServerReceipts(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, int, int)` — `UPDATE BakBuyReceipts`
- WRITE — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:579](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L579) — `Jondo.Unity.Server.Managers.BakExchangeStore.Buy(long, long, bool, long, long, long, long)` — `INSERT INTO BakBuyReceipts`
- DDL — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:119](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L119) — `Jondo.Unity.Server.Managers.BakExchangeStore.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS BakBuyReceipts`
- WRITE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:51](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L51) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_characters_exchange_archives_and_pending_quotes_atomically()` (test source; not executed) — `INSERT INTO BakBuyReceipts`
- READ — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:69](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L69) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_characters_exchange_archives_and_pending_quotes_atomically()` (test source; not executed) — `FROM BakBuyReceipts`
- WRITE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:172](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L172) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Corrupt_receipt_rolls_back_preceding_archive_changes()` (test source; not executed) — `INSERT INTO BakBuyReceipts`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("BakBuyReceipts");
SELECT COUNT(*) FROM "BakBuyReceipts";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
