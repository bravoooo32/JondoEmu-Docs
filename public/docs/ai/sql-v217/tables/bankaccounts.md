# BankAccounts — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./bankaccounts.json) | [all static SQL references](../references/bankaccounts.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | no | 1 | — |
| Kamas | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Bank.cs:137](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L137) — `Jondo.Unity.Server.Managers.Bank.EnsureTables()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | yes | 1 | — |
| ServerId | INTEGER | yes | 2 | — |
| Kamas | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_BankAccounts_1 (AccountId, ServerId) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:93](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L93) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_the_jobs_and_the_bank_of_an_account()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | yes | 1 | — |
| ServerId | INTEGER | yes | 2 | — |
| Kamas | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_BankAccounts_1 (AccountId, ServerId) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Tests/Economy/BankTests.cs:367](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/BankTests.cs#L367) — `Jondo.Unity.Tests.Economy.BankTests.The_bank_of_before_goes_to_the_server_with_the_most_characters()` (test source; not executed)

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (21)
- READ — [Jondo.Unity.Server/Managers/Bank.cs:209](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L209) — `Jondo.Unity.Server.Managers.Bank.SplitByServer(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM BankAccounts`
- READ — [Jondo.Unity.Server/Managers/Bank.cs:232](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L232) — `Jondo.Unity.Server.Managers.Bank.Accounts()` — `FROM BankAccounts`
- READ — [Jondo.Unity.Server/Managers/Bank.cs:263](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L263) — `Jondo.Unity.Server.Managers.Bank.KamasOf(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, Jondo.Unity.Server.Managers.AccountOnServer)` — `FROM BankAccounts`
- WRITE — [Jondo.Unity.Server/Managers/Bank.cs:384](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L384) — `Jondo.Unity.Server.Managers.Bank.WriteKamas(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, Jondo.Unity.Server.Managers.AccountOnServer, long)` — `INSERT INTO BankAccounts`
- DDL — [Jondo.Unity.Server/Managers/Bank.cs:137](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L137) — `Jondo.Unity.Server.Managers.Bank.EnsureTables()` — `CREATE TABLE IF NOT EXISTS BankAccounts`
- DDL — [Jondo.Unity.Server/Managers/Bank.cs:210](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L210) — `Jondo.Unity.Server.Managers.Bank.SplitByServer(Microsoft.Data.Sqlite.SqliteConnection)` — `DROP TABLE BankAccounts`
- DDL — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:93](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L93) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_the_jobs_and_the_bank_of_an_account()` (test source; not executed) — `CREATE TABLE BankAccounts`
- WRITE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:98](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L98) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_the_jobs_and_the_bank_of_an_account()` (test source; not executed) — `INSERT INTO BankAccounts`
- READ — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:105](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L105) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_the_jobs_and_the_bank_of_an_account()` (test source; not executed) — `FROM BankAccounts`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("BankAccounts");
SELECT COUNT(*) FROM "BankAccounts";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
