# Dofus2MerchantStock — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2merchantstock.json) | [all static SQL references](../references/dofus2merchantstock.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs:225](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs#L225)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Uid | INTEGER | no | 1 | — |
| CharacterId | INTEGER | yes | — | — |
| Price | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:84](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L84) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Uid | INTEGER | no | 1 | — |
| CharacterId | INTEGER | yes | — | — |
| Price | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (9)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Merchants.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Merchants.cs#L55) — `Jondo.Unity.Server.Dofus2.Dofus2Merchants.ShopOf(long)` — `FROM Dofus2MerchantStock`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Merchants.cs:106](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Merchants.cs#L106) — `Jondo.Unity.Server.Dofus2.Dofus2Merchants.WritePrice(Jondo.Unity.Server.Dofus2.Dofus2Merchants.Shop, Jondo.Unity.Server.Dofus2.Dofus2Merchants.Ware)` — `INSERT OR REPLACE INTO Dofus2MerchantStock`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Merchants.cs:115](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Merchants.cs#L115) — `Jondo.Unity.Server.Dofus2.Dofus2Merchants.Take(Jondo.Unity.Server.Dofus2.Dofus2Merchants.Shop, Jondo.Unity.Server.Dofus2.Dofus2Merchants.Ware, int)` — `DELETE FROM Dofus2MerchantStock`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs:225](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs#L225) — `CREATE TABLE IF NOT EXISTS Dofus2MerchantStock`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs:168](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs#L168) — `Jondo.Unity.Tests.Dofus2.Dofus2CommerceTests.Dispose()` (test source; not executed) — `DELETE FROM Dofus2MerchantStock`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:84](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L84) (test source; not executed) — `CREATE TABLE Dofus2MerchantStock`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:131](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L131) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.World(string, string, int)` (test source; not executed) — `INSERT INTO Dofus2MerchantStock`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2MerchantStock");
SELECT COUNT(*) FROM "Dofus2MerchantStock";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
