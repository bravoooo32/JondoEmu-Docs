# Dofus2BidPrices — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2bidprices.json) | [all static SQL references](../references/dofus2bidprices.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs:224](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs#L224)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Gid | INTEGER | no | 1 | — |
| Quantity | INTEGER | yes | — | — |
| Kamas | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (6)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2BidHouses.cs:316](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2BidHouses.cs#L316) — `Jondo.Unity.Server.Dofus2.Dofus2BidHouses.AveragePrice(int)` — `FROM Dofus2BidPrices`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2BidHouses.cs:366](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2BidHouses.cs#L366) — `Jondo.Unity.Server.Dofus2.Dofus2BidHouses.BuyAsync(Jondo.Unity.Server.Dofus2.Dofus2Player, Jondo.Unity.Server.Dofus2.Dofus2BidHouses.House, long, int, long)` — `INSERT INTO Dofus2BidPrices`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs:224](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs#L224) — `CREATE TABLE IF NOT EXISTS Dofus2BidPrices`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs:380](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs#L380) — `Jondo.Unity.Tests.Dofus2.Dofus2CommerceTests.A_lot_goes_on_sale_is_found_and_bought_and_its_kamas_go_to_the_bank()` (test source; not executed) — `DELETE FROM Dofus2BidPrices`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs:466](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs#L466) — `Jondo.Unity.Tests.Dofus2.Dofus2CommerceTests.A_seller_who_is_away_hears_of_the_sale_when_it_comes_back()` (test source; not executed) — `DELETE FROM Dofus2BidPrices`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs:676](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs#L676) — `Jondo.Unity.Tests.Dofus2.Dofus2CommerceTests.A_purchase_that_cannot_be_written_leaves_the_lot_on_sale_and_the_kamas_where_they_were()` (test source; not executed) — `DELETE FROM Dofus2BidPrices`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2BidPrices");
SELECT COUNT(*) FROM "Dofus2BidPrices";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
