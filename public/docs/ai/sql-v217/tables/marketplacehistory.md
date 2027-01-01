# MarketplaceHistory — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./marketplacehistory.json) | [all static SQL references](../references/marketplacehistory.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| SellerAccountId | INTEGER | yes | — | — |
| House | INTEGER | yes | — | — |
| Gid | INTEGER | yes | — | — |
| Quantity | INTEGER | yes | — | — |
| Effects | TEXT | no | — | — |
| Kamas | INTEGER | yes | — | — |
| Sold | INTEGER | yes | — | — |
| At | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: idx_marketplace_history_seller (SellerAccountId, At)

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:237](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L237) — `Jondo.Unity.Server.Managers.MarketplaceListings.Open()`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:913](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L913) — `Jondo.Unity.Server.Managers.MarketplaceListings.Restore(Jondo.Unity.Server.Managers.MarketplaceListings.Listing, long)` — `FROM MarketplaceHistory`
- READ — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:975](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L975) — `Jondo.Unity.Server.Managers.MarketplaceListings.HistoryOf(long, System.DateTime)` — `FROM MarketplaceHistory`
- WRITE — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:913](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L913) — `Jondo.Unity.Server.Managers.MarketplaceListings.Restore(Jondo.Unity.Server.Managers.MarketplaceListings.Listing, long)` — `DELETE FROM MarketplaceHistory`
- WRITE — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:1013](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L1013) — `Jondo.Unity.Server.Managers.MarketplaceListings.EraseAccount(long)` — `DELETE FROM MarketplaceHistory`
- WRITE — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:1063](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L1063) — `Jondo.Unity.Server.Managers.MarketplaceListings.WriteHistory(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, Jondo.Unity.Server.Managers.MarketplaceListings.Listing, bool, System.DateTime)` — `INSERT INTO MarketplaceHistory`
- DDL — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:237](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L237) — `Jondo.Unity.Server.Managers.MarketplaceListings.Open()` — `CREATE TABLE IF NOT EXISTS MarketplaceHistory`
- INDEX — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:248](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L248) — `Jondo.Unity.Server.Managers.MarketplaceListings.Open()` — `CREATE INDEX IF NOT EXISTS idx_marketplace_history_seller ON MarketplaceHistory(SellerAccountId, At)`
- WRITE — [Jondo.Unity.Tests/Economy/MarketplaceSystemPurchaseTests.cs:65](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MarketplaceSystemPurchaseTests.cs#L65) — `Jondo.Unity.Tests.Economy.MarketplaceSystemPurchaseTests.Quota_and_bank_payment_are_committed_with_the_listing_under_concurrent_buyback()` (test source; not executed) — `DELETE FROM MarketplaceHistory`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("MarketplaceHistory");
SELECT COUNT(*) FROM "MarketplaceHistory";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
