# MarketplaceSales — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./marketplacesales.json) | [all static SQL references](../references/marketplacesales.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| House | INTEGER | yes | — | — |
| Gid | INTEGER | yes | — | — |
| Quantity | INTEGER | yes | — | — |
| Price | INTEGER | yes | — | — |
| SellerAccountId | INTEGER | yes | — | — |
| BuyerCharacterId | INTEGER | yes | — | — |
| SoldAt | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: idx_marketplace_sales_gid (Gid)

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:216](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L216) — `Jondo.Unity.Server.Managers.MarketplaceListings.Open()`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (17)
- READ — [Jondo.Unity.Server/Bots/SimulatedPlayer.Gear.cs:661](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Bots/SimulatedPlayer.Gear.cs#L661) — `Jondo.Unity.Server.Bots.SimulatedPlayer.ReferencePrice(int)` — `FROM MarketplaceSales`
- READ — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:382](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L382) — `Jondo.Unity.Server.Managers.MarketplaceListings.AveragePrice(int)` — `FROM MarketplaceSales`
- READ — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:410](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L410) — `Jondo.Unity.Server.Managers.MarketplaceListings.AveragePrices()` — `FROM MarketplaceSales`
- WRITE — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:911](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L911) — `Jondo.Unity.Server.Managers.MarketplaceListings.Restore(Jondo.Unity.Server.Managers.MarketplaceListings.Listing, long)` — `DELETE FROM MarketplaceSales`
- WRITE — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:1012](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L1012) — `Jondo.Unity.Server.Managers.MarketplaceListings.EraseAccount(long)` — `DELETE FROM MarketplaceSales`
- WRITE — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:1102](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L1102) — `Jondo.Unity.Server.Managers.MarketplaceListings.WriteSale(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, Jondo.Unity.Server.Managers.MarketplaceListings.Listing, long, System.DateTime)` — `INSERT INTO MarketplaceSales`
- DDL — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:216](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L216) — `Jondo.Unity.Server.Managers.MarketplaceListings.Open()` — `CREATE TABLE IF NOT EXISTS MarketplaceSales`
- INDEX — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:226](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L226) — `Jondo.Unity.Server.Managers.MarketplaceListings.Open()` — `CREATE INDEX IF NOT EXISTS idx_marketplace_sales_gid ON MarketplaceSales(Gid)`
- WRITE — [Jondo.Unity.Tests/Economy/MarketplaceSystemPurchaseTests.cs:64](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MarketplaceSystemPurchaseTests.cs#L64) — `Jondo.Unity.Tests.Economy.MarketplaceSystemPurchaseTests.Quota_and_bank_payment_are_committed_with_the_listing_under_concurrent_buyback()` (test source; not executed) — `DELETE FROM MarketplaceSales`
- WRITE — [Jondo.Unity.Tests/Economy/MarketplaceTests.cs:430](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MarketplaceTests.cs#L430) — `Jondo.Unity.Tests.Economy.MarketplaceTests.Average_prices_reply_uses_the_owners_framed_codec_and_preserves_live_int64_prices(bool)` (test source; not executed) — `INSERT INTO MarketplaceSales`
- WRITE — [Jondo.Unity.Tests/Economy/MarketplaceTests.cs:462](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MarketplaceTests.cs#L462) — `Jondo.Unity.Tests.Economy.MarketplaceTests.Average_prices_reply_uses_the_owners_framed_codec_and_preserves_live_int64_prices(bool)` (test source; not executed) — `UPDATE MarketplaceSales`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("MarketplaceSales");
SELECT COUNT(*) FROM "MarketplaceSales";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
