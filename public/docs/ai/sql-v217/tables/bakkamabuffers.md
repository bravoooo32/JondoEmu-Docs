# BakKamaBuffers — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./bakkamabuffers.json) | [all static SQL references](../references/bakkamabuffers.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:92](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L92) — `Jondo.Unity.Server.Managers.BakExchangeStore.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| ServerId | INTEGER | yes | — | — |
| Amount | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_BakKamaBuffers_1 (AccountId, ServerId) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:212](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L212) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.CreateWorld()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| ServerId | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (7)
- READ — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:314](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L314) — `Jondo.Unity.Server.Managers.BakExchangeStore.LoadBuffer(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, long, long)` — `FROM BakKamaBuffers`
- WRITE — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:326](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L326) — `Jondo.Unity.Server.Managers.BakExchangeStore.CreditKamas(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, long, long)` — `INSERT INTO BakKamaBuffers`
- WRITE — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:338](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L338) — `Jondo.Unity.Server.Managers.BakExchangeStore.DebitKamas(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, long, long)` — `UPDATE BakKamaBuffers`
- DDL — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:92](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L92) — `Jondo.Unity.Server.Managers.BakExchangeStore.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS BakKamaBuffers`
- WRITE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L33) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_characters_exchange_archives_and_pending_quotes_atomically()` (test source; not executed) — `INSERT INTO BakKamaBuffers`
- DDL — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:212](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L212) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.CreateWorld()` (test source; not executed) — `CREATE TABLE BakKamaBuffers`
- WRITE — [Jondo.Unity.Tests/Economy/BakNativeInGameEconomyTests.cs:46](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/BakNativeInGameEconomyTests.cs#L46) — `Jondo.Unity.Tests.Economy.BakNativeInGameEconomyTests.Dispose()` (test source; not executed) — `DELETE FROM BakKamaBuffers`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("BakKamaBuffers");
SELECT COUNT(*) FROM "BakKamaBuffers";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
