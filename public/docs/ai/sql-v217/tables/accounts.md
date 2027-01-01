# Accounts — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./accounts.json) | [all static SQL references](../references/accounts.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:807](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L807) — `Jondo.Unity.Server.DatabaseManager.EnsureAuthDatabase()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Login | TEXT | yes | — | — |
| Password | TEXT | yes | — | — |
| Nickname | TEXT | yes | — | — |
| GameToken | TEXT | no | — | — |
| Role | INTEGER | yes | — | 1 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Accounts_1 (Login) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:47](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L47) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.ShopAccountServicesTests()` (test source; not executed)
- CREATE — [Jondo.Unity.Tests/Launcher/AccountServicesEndToEndTests.cs:216](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Launcher/AccountServicesEndToEndTests.cs#L216) — `Jondo.Unity.Tests.Launcher.AccountServicesEndToEndTests.PrivateFixture.PrivateFixture()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Login | TEXT | no | — | — |
| Password | TEXT | no | — | — |
| Nickname | TEXT | no | — | — |
| Role | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [ModSources/Heroes.Server/Tests/HeroesAiTestWorld.cs:168](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Heroes.Server/Tests/HeroesAiTestWorld.cs#L168) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Login | TEXT | yes | — | — |
| Password | TEXT | yes | — | — |
| Nickname | TEXT | yes | — | — |
| Role | INTEGER | yes | — | 1 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Accounts_1 (Login) UNIQUE

## Static SQL read/write/migration candidates (61)
- READ — [Jondo.Unity.Server/Managers/AccountServicesStore.cs:329](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountServicesStore.cs#L329) — `Jondo.Unity.Server.Managers.AccountServicesStore.AccountName(long)` — `FROM Accounts`
- READ — [Jondo.Unity.Server/Managers/AccountServicesStore.cs:357](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountServicesStore.cs#L357) — `Jondo.Unity.Server.Managers.AccountServicesStore.ValidateNickname(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, string, string, System.DateTimeOffset, bool)` — `FROM Accounts`
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1493](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1493) — `Jondo.Unity.Server.DatabaseManager.IsAccountActive(long)` — `FROM Accounts`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:876](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L876) — `Jondo.Unity.Server.DatabaseManager.EnsureAuthDatabase()` — `UPDATE Accounts`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:883](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L883) — `Jondo.Unity.Server.DatabaseManager.EnsureAuthDatabase()` — `UPDATE Accounts`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:978](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L978) — `Jondo.Unity.Server.DatabaseManager.EnsureAuthDatabase()` — `UPDATE Accounts`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:807](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L807) — `Jondo.Unity.Server.DatabaseManager.EnsureAuthDatabase()` — `CREATE TABLE IF NOT EXISTS Accounts`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:840](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L840) — `Jondo.Unity.Server.DatabaseManager.EnsureAuthDatabase()` — `ALTER TABLE Accounts`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:907](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L907) — `Jondo.Unity.Server.DatabaseManager.EnsureAuthDatabase()` — `ALTER TABLE Accounts`
- MIGRATION — [Jondo.Unity.Server/Managers/DatabaseManager.cs:840](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L840) — `Jondo.Unity.Server.DatabaseManager.EnsureAuthDatabase()` — `ADD Role INTEGER NOT NULL DEFAULT 1`
- MIGRATION — [Jondo.Unity.Server/Managers/DatabaseManager.cs:907](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L907) — `Jondo.Unity.Server.DatabaseManager.EnsureAuthDatabase()` — `ADD GameToken TEXT`
- MIGRATION — [Jondo.Unity.Server/Managers/DatabaseManager.cs:938](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L938) — `Jondo.Unity.Server.DatabaseManager.EnsureAuthDatabase()` — `ADD LauncherToken TEXT`
- DDL — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:47](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L47) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.ShopAccountServicesTests()` (test source; not executed) — `CREATE TABLE Accounts`
- WRITE — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:48](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L48) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.ShopAccountServicesTests()` (test source; not executed) — `INSERT INTO Accounts`
- READ — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:135](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L135) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.Nickname_payment_is_atomic_and_changes_only_public_identity(string, long, long)` (test source; not executed) — `FROM Accounts`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Accounts");
SELECT COUNT(*) FROM "Accounts";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
