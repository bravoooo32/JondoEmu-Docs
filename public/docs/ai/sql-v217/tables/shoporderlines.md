# ShopOrderLines — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./shoporderlines.json) | [all static SQL references](../references/shoporderlines.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/ShopStore.cs:68](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L68) — `Jondo.Unity.Server.Managers.ShopStore.EnsureSchema()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| OrderId | TEXT | yes | 1 | — |
| AccountId | INTEGER | yes | — | — |
| ArticleId | TEXT | yes | 2 | — |
| Quantity | INTEGER | yes | — | — |
| UnitPrice | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_ShopOrderLines_1 (OrderId, ArticleId) UNIQUE

## Static SQL read/write/migration candidates (6)
- READ — [Jondo.Unity.Server/Managers/ShopStore.cs:378](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L378) — `Jondo.Unity.Server.Managers.ShopStore.CheckAvailability(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, Jondo.Unity.Server.Managers.ShopArticle, int)` — `FROM ShopOrderLines`
- READ — [Jondo.Unity.Server/Managers/ShopStore.cs:386](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L386) — `Jondo.Unity.Server.Managers.ShopStore.CheckAvailability(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, Jondo.Unity.Server.Managers.ShopArticle, int)` — `FROM ShopOrderLines`
- WRITE — [Jondo.Unity.Server/Managers/ShopStore.cs:351](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L351) — `Jondo.Unity.Server.Managers.ShopStore.Purchase(long, long, string, Jondo.Unity.Server.Managers.ShopCurrency, Jondo.Unity.Server.Managers.ShopCatalog?, Jondo.Unity.Server.Managers.ShopCart?, long?)` — `INSERT INTO ShopOrderLines`
- DDL — [Jondo.Unity.Server/Managers/ShopStore.cs:68](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L68) — `Jondo.Unity.Server.Managers.ShopStore.EnsureSchema()` — `CREATE TABLE IF NOT EXISTS ShopOrderLines`
- INDEX — [Jondo.Unity.Server/Managers/ShopStore.cs:72](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L72) — `Jondo.Unity.Server.Managers.ShopStore.EnsureSchema()` — `CREATE INDEX IF NOT EXISTS IX_ShopOrderLines_Article ON ShopOrderLines(ArticleId,AccountId)`
- READ — [Jondo.Unity.Tests/Economy/ShopStoreTests.cs:303](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopStoreTests.cs#L303) — `Jondo.Unity.Tests.Economy.ShopStoreTests.Delivery_failure_rolls_back_debit_order_and_gift_then_allows_a_safe_retry()` (test source; not executed) — `FROM ShopOrderLines`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("ShopOrderLines");
SELECT COUNT(*) FROM "ShopOrderLines";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
