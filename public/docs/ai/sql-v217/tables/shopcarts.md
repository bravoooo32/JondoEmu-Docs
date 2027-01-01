# ShopCarts — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./shopcarts.json) | [all static SQL references](../references/shopcarts.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/ShopStore.cs:58](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L58) — `Jondo.Unity.Server.Managers.ShopStore.EnsureSchema()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | TEXT | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| CharacterId | INTEGER | yes | — | — |
| CatalogVersion | TEXT | yes | — | — |
| Lines | TEXT | yes | — | — |
| CreatedUtc | INTEGER | yes | — | — |
| ExpiresUtc | INTEGER | yes | — | — |
| OrderId | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_ShopCarts_1 (Id) UNIQUE

## Static SQL read/write/migration candidates (10)
- READ — [Jondo.Unity.Server/Managers/ShopStore.cs:137](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L137) — `Jondo.Unity.Server.Managers.ShopStore.CreateCart(long, long, System.Collections.Generic.IEnumerable<Jondo.Unity.Server.Managers.ShopLine>, Jondo.Unity.Server.Managers.ShopCatalog?)` — `FROM ShopCarts`
- READ — [Jondo.Unity.Server/Managers/ShopStore.cs:166](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L166) — `Jondo.Unity.Server.Managers.ShopStore.ReadCart(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, long, string)` — `FROM ShopCarts`
- WRITE — [Jondo.Unity.Server/Managers/ShopStore.cs:143](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L143) — `Jondo.Unity.Server.Managers.ShopStore.CreateCart(long, long, System.Collections.Generic.IEnumerable<Jondo.Unity.Server.Managers.ShopLine>, Jondo.Unity.Server.Managers.ShopCatalog?)` — `INSERT INTO ShopCarts`
- WRITE — [Jondo.Unity.Server/Managers/ShopStore.cs:189](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L189) — `Jondo.Unity.Server.Managers.ShopStore.UpdateCart(long, string, System.Collections.Generic.IEnumerable<Jondo.Unity.Server.Managers.ShopLine>, Jondo.Unity.Server.Managers.ShopCatalog?)` — `UPDATE ShopCarts`
- WRITE — [Jondo.Unity.Server/Managers/ShopStore.cs:358](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L358) — `Jondo.Unity.Server.Managers.ShopStore.Purchase(long, long, string, Jondo.Unity.Server.Managers.ShopCurrency, Jondo.Unity.Server.Managers.ShopCatalog?, Jondo.Unity.Server.Managers.ShopCart?, long?)` — `UPDATE ShopCarts`
- DDL — [Jondo.Unity.Server/Managers/ShopStore.cs:58](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L58) — `Jondo.Unity.Server.Managers.ShopStore.EnsureSchema()` — `CREATE TABLE IF NOT EXISTS ShopCarts`
- INDEX — [Jondo.Unity.Server/Managers/ShopStore.cs:62](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L62) — `Jondo.Unity.Server.Managers.ShopStore.EnsureSchema()` — `CREATE INDEX IF NOT EXISTS IX_ShopCarts_Account ON ShopCarts(AccountId,ExpiresUtc)`
- WRITE — [Jondo.Unity.Tests/Economy/ShopHttpApiTests.cs:380](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopHttpApiTests.cs#L380) — `Jondo.Unity.Tests.Economy.ShopHttpApiTests.Paid_native_retry_recovers_original_receipt_contents_after_catalogue_change_or_removal_and_expiry(bool)` (test source; not executed) — `UPDATE ShopCarts`
- WRITE — [Jondo.Unity.Tests/Economy/ShopStoreTests.cs:150](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopStoreTests.cs#L150) — `Jondo.Unity.Tests.Economy.ShopStoreTests.Paid_receipt_is_recovered_before_a_stale_content_snapshot_without_another_delivery()` (test source; not executed) — `UPDATE ShopCarts`
- WRITE — [Jondo.Unity.Tests/Economy/ShopStoreTests.cs:347](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopStoreTests.cs#L347) — `Jondo.Unity.Tests.Economy.ShopStoreTests.Expired_carts_and_scheduled_offers_cannot_be_charged()` (test source; not executed) — `UPDATE ShopCarts`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("ShopCarts");
SELECT COUNT(*) FROM "ShopCarts";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
