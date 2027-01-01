# MarketplaceListings — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./marketplacelistings.json) | [all static SQL references](../references/marketplacelistings.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| House | INTEGER | yes | — | — |
| SellerCharacterId | INTEGER | yes | — | — |
| SellerAccountId | INTEGER | yes | — | — |
| Gid | INTEGER | yes | — | — |
| ItemType | INTEGER | yes | — | — |
| Quantity | INTEGER | yes | — | — |
| Effects | TEXT | no | — | — |
| Price | INTEGER | yes | — | — |
| ListedAt | INTEGER | yes | — | — |
| ExpiresAt | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: idx_marketplace_listings_seller (SellerAccountId, House)

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:201](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L201) — `Jondo.Unity.Server.Managers.MarketplaceListings.Open()`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (11)
- READ — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:161](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L161) — `Jondo.Unity.Server.Managers.MarketplaceListings.Load()` — `FROM MarketplaceListings`
- WRITE — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:483](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L483) — `Jondo.Unity.Server.Managers.MarketplaceListings.Add(Jondo.Unity.Server.Managers.Marketplaces.House, long, long, int, int, int, string, long, System.DateTime)` — `INSERT INTO MarketplaceListings`
- WRITE — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:563](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L563) — `Jondo.Unity.Server.Managers.MarketplaceListings.AddMany(System.Collections.Generic.IReadOnlyList<Jondo.Unity.Server.Managers.MarketplaceListings.NewLot>, System.DateTime)` — `INSERT INTO MarketplaceListings`
- WRITE — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:631](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L631) — `Jondo.Unity.Server.Managers.MarketplaceListings.WithdrawMany(long, System.Collections.Generic.IReadOnlyList<int>)` — `DELETE FROM MarketplaceListings`
- DDL — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:201](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L201) — `Jondo.Unity.Server.Managers.MarketplaceListings.Open()` — `CREATE TABLE IF NOT EXISTS MarketplaceListings`
- INDEX — [Jondo.Unity.Server/Managers/MarketplaceListings.cs:214](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L214) — `Jondo.Unity.Server.Managers.MarketplaceListings.Open()` — `CREATE INDEX IF NOT EXISTS idx_marketplace_listings_seller ON MarketplaceListings(SellerAccountId, House)`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("MarketplaceListings");
SELECT COUNT(*) FROM "MarketplaceListings";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
