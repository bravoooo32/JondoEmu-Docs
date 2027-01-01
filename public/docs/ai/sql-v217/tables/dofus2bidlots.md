# Dofus2BidLots — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2bidlots.json) | [all static SQL references](../references/dofus2bidlots.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs:222](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs#L222)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Uid | INTEGER | no | 1 | — |
| House | INTEGER | yes | — | — |
| SellerAccount | INTEGER | yes | — | — |
| Price | INTEGER | yes | — | — |
| ListedAt | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:83](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L83) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Uid | INTEGER | no | 1 | — |
| House | INTEGER | yes | — | — |
| SellerAccount | INTEGER | yes | — | — |
| Price | INTEGER | yes | — | — |
| ListedAt | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (9)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2BidHouses.cs:89](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2BidHouses.cs#L89) — `Jondo.Unity.Server.Dofus2.Dofus2BidHouses.Lots.get` — `FROM Dofus2BidLots`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2BidHouses.cs:105](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2BidHouses.cs#L105) — `Jondo.Unity.Server.Dofus2.Dofus2BidHouses.Write(Jondo.Unity.Server.Dofus2.Dofus2BidHouses.Lot)` — `INSERT OR REPLACE INTO Dofus2BidLots`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2BidHouses.cs:113](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2BidHouses.cs#L113) — `Jondo.Unity.Server.Dofus2.Dofus2BidHouses.Remove(Jondo.Unity.Server.Dofus2.Dofus2BidHouses.Lot)` — `DELETE FROM Dofus2BidLots`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs:222](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs#L222) — `CREATE TABLE IF NOT EXISTS Dofus2BidLots`
- READ — [Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs:164](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs#L164) — `Jondo.Unity.Tests.Dofus2.Dofus2CommerceTests.Dispose()` (test source; not executed) — `FROM Dofus2BidLots`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs:165](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs#L165) — `Jondo.Unity.Tests.Dofus2.Dofus2CommerceTests.Dispose()` (test source; not executed) — `DELETE FROM Dofus2BidLots`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:83](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L83) (test source; not executed) — `CREATE TABLE Dofus2BidLots`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2BidLots");
SELECT COUNT(*) FROM "Dofus2BidLots";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
