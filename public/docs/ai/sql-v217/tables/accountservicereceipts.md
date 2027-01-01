# AccountServiceReceipts — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./accountservicereceipts.json) | [all static SQL references](../references/accountservicereceipts.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/AccountServicesStore.cs:76](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountServicesStore.cs#L76) — `Jondo.Unity.Server.Managers.AccountServicesStore.Open()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | TEXT | no | 1 | — |
| QuoteId | TEXT | yes | — | — |
| AccountId | INTEGER | yes | — | — |
| CreatedUtc | INTEGER | yes | — | — |
| Body | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_AccountServiceReceipts_2 (QuoteId) UNIQUE; sqlite_autoindex_AccountServiceReceipts_1 (Id) UNIQUE

## Static SQL read/write/migration candidates (12)
- READ — [Jondo.Unity.Server/Managers/AccountServicesStore.cs:484](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountServicesStore.cs#L484) — `Jondo.Unity.Server.Managers.AccountServicesStore.Receipt(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, long, string)` — `FROM AccountServiceReceipts`
- WRITE — [Jondo.Unity.Server/Managers/AccountServicesStore.cs:275](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountServicesStore.cs#L275) — `Jondo.Unity.Server.Managers.AccountServicesStore.Purchase(long, string, string, long, long)` — `INSERT INTO AccountServiceReceipts`
- DDL — [Jondo.Unity.Server/Managers/AccountServicesStore.cs:76](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountServicesStore.cs#L76) — `Jondo.Unity.Server.Managers.AccountServicesStore.Open()` — `CREATE TABLE IF NOT EXISTS AccountServiceReceipts`
- READ — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:137](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L137) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.Nickname_payment_is_atomic_and_changes_only_public_identity(string, long, long)` (test source; not executed) — `FROM AccountServiceReceipts`
- READ — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:149](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L149) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.Paid_retry_survives_expiration_catalogue_change_and_disconnected_payer(string)` (test source; not executed) — `FROM AccountServiceReceipts`
- READ — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:206](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L206) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.Changed_payer_catalogue_or_confirmation_is_rejected_before_spending()` (test source; not executed) — `FROM AccountServiceReceipts`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AccountServiceReceipts");
SELECT COUNT(*) FROM "AccountServiceReceipts";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
