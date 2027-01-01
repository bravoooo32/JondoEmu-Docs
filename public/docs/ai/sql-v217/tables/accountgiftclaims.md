# AccountGiftClaims — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./accountgiftclaims.json) | [all static SQL references](../references/accountgiftclaims.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Gifts.cs:375](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Gifts.cs#L375) — `Jondo.Unity.Server.Managers.Gifts.EnsureTable()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| GiftId | INTEGER | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| CharacterId | INTEGER | yes | — | — |
| Receipt | TEXT | yes | — | — |
| Claimed | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/Gifts.cs:234](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Gifts.cs#L234) — `Jondo.Unity.Server.Managers.Gifts.Claim(long, int, long)` — `FROM AccountGiftClaims`
- WRITE — [Jondo.Unity.Server/Managers/Gifts.cs:288](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Gifts.cs#L288) — `Jondo.Unity.Server.Managers.Gifts.Claim(long, int, long)` — `INSERT INTO AccountGiftClaims`
- DDL — [Jondo.Unity.Server/Managers/Gifts.cs:375](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Gifts.cs#L375) — `Jondo.Unity.Server.Managers.Gifts.EnsureTable()` — `CREATE TABLE IF NOT EXISTS AccountGiftClaims`
- WRITE — [Jondo.Unity.Tests/Economy/ShopGiftDeliveryTests.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopGiftDeliveryTests.cs#L39) — `Jondo.Unity.Tests.Economy.ShopGiftDeliveryTests.Cleanup(long, params long[])` (test source; not executed) — `DELETE FROM AccountGiftClaims`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AccountGiftClaims");
SELECT COUNT(*) FROM "AccountGiftClaims";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
