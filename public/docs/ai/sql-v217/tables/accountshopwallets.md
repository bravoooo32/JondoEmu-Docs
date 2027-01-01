# AccountShopWallets — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./accountshopwallets.json) | [all static SQL references](../references/accountshopwallets.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/AccountServicesStore.cs:66](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountServicesStore.cs#L66) — `Jondo.Unity.Server.Managers.AccountServicesStore.Open()`
- CREATE — [Jondo.Unity.Server/Managers/BakOgrineLedger.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakOgrineLedger.cs#L20) — `Jondo.Unity.Server.Managers.BakOgrineLedger.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)`
- CREATE — [Jondo.Unity.Server/Managers/ShopStore.cs:53](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L53) — `Jondo.Unity.Server.Managers.ShopStore.EnsureSchema()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | no | 1 | — |
| Ogrines | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:37](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L37) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.ShopAccountServicesTests()` (test source; not executed)
- CREATE — [Jondo.Unity.Tests/Economy/BakExchangeTests.cs:30](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/BakExchangeTests.cs#L30) — `Jondo.Unity.Tests.Economy.BakExchangeTests.BakExchangeTests()` (test source; not executed)
- CREATE — [Jondo.Unity.Tests/Launcher/AccountServicesEndToEndTests.cs:204](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Launcher/AccountServicesEndToEndTests.cs#L204) — `Jondo.Unity.Tests.Launcher.AccountServicesEndToEndTests.PrivateFixture.PrivateFixture()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | no | 1 | — |
| Ogrines | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (31)
- READ — [Jondo.Unity.Server/Managers/BakOgrineLedger.cs:44](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakOgrineLedger.cs#L44) — `Jondo.Unity.Server.Managers.BakOgrineLedger.Total(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, long)` — `FROM AccountShopWallets`
- WRITE — [Jondo.Unity.Server/Managers/BakOgrineLedger.cs:74](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakOgrineLedger.cs#L74) — `Jondo.Unity.Server.Managers.BakOgrineLedger.Expire(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, long)` — `UPDATE AccountShopWallets`
- WRITE — [Jondo.Unity.Server/Managers/BakOgrineLedger.cs:114](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakOgrineLedger.cs#L114) — `Jondo.Unity.Server.Managers.BakOgrineLedger.Debit(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, long)` — `UPDATE AccountShopWallets`
- WRITE — [Jondo.Unity.Server/Managers/BakOgrineLedger.cs:172](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakOgrineLedger.cs#L172) — `Jondo.Unity.Server.Managers.BakOgrineLedger.Credit(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, long, long, bool)` — `INSERT INTO AccountShopWallets`
- DDL — [Jondo.Unity.Server/Managers/AccountServicesStore.cs:66](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountServicesStore.cs#L66) — `Jondo.Unity.Server.Managers.AccountServicesStore.Open()` — `CREATE TABLE IF NOT EXISTS AccountShopWallets`
- DDL — [Jondo.Unity.Server/Managers/BakOgrineLedger.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakOgrineLedger.cs#L20) — `Jondo.Unity.Server.Managers.BakOgrineLedger.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS AccountShopWallets`
- DDL — [Jondo.Unity.Server/Managers/ShopStore.cs:53](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L53) — `Jondo.Unity.Server.Managers.ShopStore.EnsureSchema()` — `CREATE TABLE IF NOT EXISTS AccountShopWallets`
- DDL — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:37](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L37) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.ShopAccountServicesTests()` (test source; not executed) — `CREATE TABLE AccountShopWallets`
- WRITE — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:44](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L44) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.ShopAccountServicesTests()` (test source; not executed) — `INSERT INTO AccountShopWallets`
- WRITE — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:214](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L214) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.Insufficient_funds_preserve_everything(string, string)` (test source; not executed) — `UPDATE AccountShopWallets`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AccountShopWallets");
SELECT COUNT(*) FROM "AccountShopWallets";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
