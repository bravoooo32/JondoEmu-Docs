# BankItems — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./bankitems.json) | [all static SQL references](../references/bankitems.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Uid | INTEGER | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| Gid | INTEGER | yes | — | — |
| Quantity | INTEGER | yes | — | 1 |
| Effects | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: BankItemsByAccount (AccountId)

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Bank.cs:143](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L143) — `Jondo.Unity.Server.Managers.Bank.EnsureTables()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Uid | INTEGER | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| ServerId | INTEGER | yes | — | 0 |
| Gid | INTEGER | yes | — | — |
| Quantity | INTEGER | yes | — | 1 |
| Effects | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:95](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L95) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_the_jobs_and_the_bank_of_an_account()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Uid | INTEGER | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| ServerId | INTEGER | yes | — | 0 |
| Gid | INTEGER | yes | — | — |
| Quantity | INTEGER | yes | — | 1 |
| Effects | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/Economy/BankTests.cs:369](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/BankTests.cs#L369) — `Jondo.Unity.Tests.Economy.BankTests.The_bank_of_before_goes_to_the_server_with_the_most_characters()` (test source; not executed)

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (37)
- READ — [Jondo.Unity.Server/Managers/Bank.cs:162](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L162) — `Jondo.Unity.Server.Managers.Bank.EnsureTables()` — `FROM BankItems`
- READ — [Jondo.Unity.Server/Managers/Bank.cs:231](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L231) — `Jondo.Unity.Server.Managers.Bank.Accounts()` — `FROM BankItems`
- READ — [Jondo.Unity.Server/Managers/Bank.cs:289](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L289) — `Jondo.Unity.Server.Managers.Bank.ItemsOf(Microsoft.Data.Sqlite.SqliteConnection, Jondo.Unity.Server.Managers.AccountOnServer)` — `FROM BankItems`
- WRITE — [Jondo.Unity.Server/Managers/Bank.cs:197](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L197) — `Jondo.Unity.Server.Managers.Bank.SplitByServer(Microsoft.Data.Sqlite.SqliteConnection)` — `UPDATE BankItems`
- WRITE — [Jondo.Unity.Server/Managers/Bank.cs:581](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L581) — `Jondo.Unity.Server.Managers.Bank.DepositAsync(Jondo.Unity.Server.Managers.AccountOnServer, long, long, int)` — `INSERT INTO BankItems`
- WRITE — [Jondo.Unity.Server/Managers/Bank.cs:595](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L595) — `Jondo.Unity.Server.Managers.Bank.DepositAsync(Jondo.Unity.Server.Managers.AccountOnServer, long, long, int)` — `UPDATE BankItems`
- DDL — [Jondo.Unity.Server/Managers/Bank.cs:143](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L143) — `Jondo.Unity.Server.Managers.Bank.EnsureTables()` — `CREATE TABLE IF NOT EXISTS BankItems`
- DDL — [Jondo.Unity.Server/Managers/Bank.cs:195](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L195) — `Jondo.Unity.Server.Managers.Bank.SplitByServer(Microsoft.Data.Sqlite.SqliteConnection)` — `ALTER TABLE BankItems`
- MIGRATION — [Jondo.Unity.Server/Managers/Bank.cs:195](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L195) — `Jondo.Unity.Server.Managers.Bank.SplitByServer(Microsoft.Data.Sqlite.SqliteConnection)` — `ADD ServerId INTEGER NOT NULL DEFAULT 0`
- INDEX — [Jondo.Unity.Server/Managers/Bank.cs:151](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L151) — `Jondo.Unity.Server.Managers.Bank.EnsureTables()` — `CREATE INDEX IF NOT EXISTS BankItemsByAccount ON BankItems (AccountId)`
- DDL — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:95](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L95) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_the_jobs_and_the_bank_of_an_account()` (test source; not executed) — `CREATE TABLE BankItems`
- WRITE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:99](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L99) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_the_jobs_and_the_bank_of_an_account()` (test source; not executed) — `INSERT INTO BankItems`
- READ — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:106](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L106) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_the_jobs_and_the_bank_of_an_account()` (test source; not executed) — `FROM BankItems`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("BankItems");
SELECT COUNT(*) FROM "BankItems";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
