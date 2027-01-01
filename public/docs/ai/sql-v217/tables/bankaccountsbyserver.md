# BankAccountsByServer — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./bankaccountsbyserver.json) | [all static SQL references](../references/bankaccountsbyserver.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Bank.cs:203](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L203) — `Jondo.Unity.Server.Managers.Bank.SplitByServer(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | yes | 1 | — |
| ServerId | INTEGER | yes | 2 | — |
| Kamas | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_BankAccountsByServer_1 (AccountId, ServerId) UNIQUE

## Static SQL read/write/migration candidates (3)
- WRITE — [Jondo.Unity.Server/Managers/Bank.cs:208](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L208) — `Jondo.Unity.Server.Managers.Bank.SplitByServer(Microsoft.Data.Sqlite.SqliteConnection)` — `INSERT INTO BankAccountsByServer`
- DDL — [Jondo.Unity.Server/Managers/Bank.cs:203](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L203) — `Jondo.Unity.Server.Managers.Bank.SplitByServer(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE BankAccountsByServer`
- DDL — [Jondo.Unity.Server/Managers/Bank.cs:211](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Bank.cs#L211) — `Jondo.Unity.Server.Managers.Bank.SplitByServer(Microsoft.Data.Sqlite.SqliteConnection)` — `ALTER TABLE BankAccountsByServer`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("BankAccountsByServer");
SELECT COUNT(*) FROM "BankAccountsByServer";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
