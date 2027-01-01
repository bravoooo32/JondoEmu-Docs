# ShopOrders — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./shoporders.json) | [all static SQL references](../references/shoporders.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/ShopStore.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L63) — `Jondo.Unity.Server.Managers.ShopStore.EnsureSchema()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | TEXT | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| CharacterId | INTEGER | yes | — | — |
| CartId | TEXT | yes | — | — |
| Currency | INTEGER | yes | — | — |
| Amount | INTEGER | yes | — | — |
| CatalogVersion | TEXT | yes | — | — |
| Receipt | TEXT | yes | — | — |
| CreatedUtc | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_ShopOrders_2 (AccountId, CartId) UNIQUE; sqlite_autoindex_ShopOrders_1 (Id) UNIQUE

## Static SQL read/write/migration candidates (14)
- READ — [Jondo.Unity.Server/Managers/ShopStore.cs:204](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L204) — `Jondo.Unity.Server.Managers.ShopStore.GetOrder(long, string)` — `FROM ShopOrders`
- READ — [Jondo.Unity.Server/Managers/ShopStore.cs:234](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L234) — `Jondo.Unity.Server.Managers.ShopStore.Purchase(long, long, string, Jondo.Unity.Server.Managers.ShopCurrency, Jondo.Unity.Server.Managers.ShopCatalog?, Jondo.Unity.Server.Managers.ShopCart?, long?)` — `FROM ShopOrders`
- WRITE — [Jondo.Unity.Server/Managers/ShopStore.cs:342](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L342) — `Jondo.Unity.Server.Managers.ShopStore.Purchase(long, long, string, Jondo.Unity.Server.Managers.ShopCurrency, Jondo.Unity.Server.Managers.ShopCatalog?, Jondo.Unity.Server.Managers.ShopCart?, long?)` — `INSERT INTO ShopOrders`
- DDL — [Jondo.Unity.Server/Managers/ShopStore.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L63) — `Jondo.Unity.Server.Managers.ShopStore.EnsureSchema()` — `CREATE TABLE IF NOT EXISTS ShopOrders`
- READ — [Jondo.Unity.Tests/Economy/ShopHttpApiTests.cs:409](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopHttpApiTests.cs#L409) — `Jondo.Unity.Tests.Economy.ShopHttpApiTests.Paid_native_retry_recovers_original_receipt_contents_after_catalogue_change_or_removal_and_expiry(bool)` (test source; not executed) — `FROM ShopOrders`
- READ — [Jondo.Unity.Tests/Economy/ShopStoreTests.cs:113](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopStoreTests.cs#L113) — `Jondo.Unity.Tests.Economy.ShopStoreTests.Cart_changed_after_http_quote_validation_cannot_change_charge_or_contents(bool, int)` (test source; not executed) — `FROM ShopOrders`
- READ — [Jondo.Unity.Tests/Economy/ShopStoreTests.cs:138](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopStoreTests.cs#L138) — `Jondo.Unity.Tests.Economy.ShopStoreTests.Checkout_rejects_a_foreign_snapshot_and_a_changed_confirmed_amount_without_debit()` (test source; not executed) — `FROM ShopOrders`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("ShopOrders");
SELECT COUNT(*) FROM "ShopOrders";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
