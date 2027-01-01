# MarketplaceSystemPurchaseQuota — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./marketplacesystempurchasequota.json) | [all static SQL references](../references/marketplacesystempurchasequota.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:227](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L227) — `Jondo.Unity.Server.Managers.MarketplaceListings.Open()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| ListingId | INTEGER | no | 1 | — |
| BuyerCharacterId | INTEGER | yes | — | — |
| House | INTEGER | yes | — | — |
| SellerAccountId | INTEGER | yes | — | — |
| Purpose | TEXT | yes | — | — |
| At | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (5)
- READ — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:696](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L696) — `Jondo.Unity.Server.Managers.MarketplaceListings.PurchaseCount(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, long, int, long, string, System.DateTimeOffset)` — `FROM MarketplaceSystemPurchaseQuota`
- WRITE — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:745](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L745) — `Jondo.Unity.Server.Managers.MarketplaceListings.UsePurchaseQuota(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, Jondo.Unity.Server.Managers.MarketplaceListings.Listing, Jondo.Unity.ServerMods.MarketplacePurchaseQuota, System.DateTime)` — `INSERT INTO MarketplaceSystemPurchaseQuota`
- DDL — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:227](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L227) — `Jondo.Unity.Server.Managers.MarketplaceListings.Open()` — `CREATE TABLE IF NOT EXISTS MarketplaceSystemPurchaseQuota`
- INDEX — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:235](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L235) — `Jondo.Unity.Server.Managers.MarketplaceListings.Open()` — `CREATE INDEX IF NOT EXISTS idx_marketplace_system_quota ON MarketplaceSystemPurchaseQuota(BuyerCharacterId, House, SellerAccountId, Purpose, At)`
- WRITE — [Jondo.Unity.Tests/Economy/MarketplaceSystemPurchaseTests.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MarketplaceSystemPurchaseTests.cs#L63) — `Jondo.Unity.Tests.Economy.MarketplaceSystemPurchaseTests.Quota_and_bank_payment_are_committed_with_the_listing_under_concurrent_buyback()` (test source; not executed) — `DELETE FROM MarketplaceSystemPurchaseQuota`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("MarketplaceSystemPurchaseQuota");
SELECT COUNT(*) FROM "MarketplaceSystemPurchaseQuota";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
