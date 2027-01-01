# AccountServiceQuotes — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./accountservicequotes.json) | [all static SQL references](../references/accountservicequotes.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/AccountServicesStore.cs:69](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountServicesStore.cs#L69) — `Jondo.Unity.Server.Managers.AccountServicesStore.Open()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | TEXT | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| Kind | TEXT | yes | — | — |
| ArticleId | TEXT | yes | — | — |
| Currency | TEXT | yes | — | — |
| Amount | INTEGER | yes | — | — |
| CreatedUtc | INTEGER | yes | — | — |
| ExpiresUtc | INTEGER | yes | — | — |
| PayerCharacterId | INTEGER | yes | — | — |
| Parameters | TEXT | yes | — | — |
| Fingerprint | TEXT | yes | — | — |
| ReservedName | TEXT | no | — | — |
| ReceiptId | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_AccountServiceQuotes_1 (Id) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:216](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L216) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.CreateWorld()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | no | — | — |
| Kind | TEXT | no | — | — |
| ReceiptId | TEXT | no | — | — |
| Parameters | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (14)
- READ — [Jondo.Unity.Server/Managers/AccountPublicIdentity.cs:113](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountPublicIdentity.cs#L113) — `Jondo.Unity.Server.Managers.AccountPublicIdentity.ProtectedNickname(string)` — `FROM AccountServiceQuotes`
- READ — [Jondo.Unity.Server/Managers/AccountServicesStore.cs:369](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountServicesStore.cs#L369) — `Jondo.Unity.Server.Managers.AccountServicesStore.ValidateNickname(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, string, string, System.DateTimeOffset, bool)` — `FROM AccountServiceQuotes`
- READ — [Jondo.Unity.Server/Managers/AccountServicesStore.cs:471](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountServicesStore.cs#L471) — `Jondo.Unity.Server.Managers.AccountServicesStore.ReadQuote(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, long, string)` — `FROM AccountServiceQuotes`
- WRITE — [Jondo.Unity.Server/Managers/AccountServicesStore.cs:169](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountServicesStore.cs#L169) — `Jondo.Unity.Server.Managers.AccountServicesStore.Quote(long, string, string, string?, long, string?, long)` — `UPDATE AccountServiceQuotes`
- WRITE — [Jondo.Unity.Server/Managers/AccountServicesStore.cs:188](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountServicesStore.cs#L188) — `Jondo.Unity.Server.Managers.AccountServicesStore.Quote(long, string, string, string?, long, string?, long)` — `INSERT INTO AccountServiceQuotes`
- WRITE — [Jondo.Unity.Server/Managers/AccountServicesStore.cs:276](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountServicesStore.cs#L276) — `Jondo.Unity.Server.Managers.AccountServicesStore.Purchase(long, string, string, long, long)` — `UPDATE AccountServiceQuotes`
- DDL — [Jondo.Unity.Server/Managers/AccountServicesStore.cs:69](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountServicesStore.cs#L69) — `Jondo.Unity.Server.Managers.AccountServicesStore.Open()` — `CREATE TABLE IF NOT EXISTS AccountServiceQuotes`
- INDEX — [Jondo.Unity.Server/Managers/AccountServicesStore.cs:74](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountServicesStore.cs#L74) — `Jondo.Unity.Server.Managers.AccountServicesStore.Open()` — `CREATE INDEX IF NOT EXISTS IX_AccountServiceQuotes_Reservation ON AccountServiceQuotes(ReservedName,ExpiresUtc)`
- WRITE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:50](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L50) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_characters_exchange_archives_and_pending_quotes_atomically()` (test source; not executed) — `INSERT INTO AccountServiceQuotes`
- READ — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:77](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L77) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Migration_moves_characters_exchange_archives_and_pending_quotes_atomically()` (test source; not executed) — `FROM AccountServiceQuotes`
- DDL — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:216](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L216) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.CreateWorld()` (test source; not executed) — `CREATE TABLE AccountServiceQuotes`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AccountServiceQuotes");
SELECT COUNT(*) FROM "AccountServiceQuotes";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
