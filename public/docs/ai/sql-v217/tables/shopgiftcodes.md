# ShopGiftCodes — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./shopgiftcodes.json) | [all static SQL references](../references/shopgiftcodes.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs:57](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs#L57) — `Jondo.Unity.Server.Managers.ShopGiftCodeStore.EnsureSchema()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Digest | TEXT | no | 1 | — |
| Gid | INTEGER | yes | — | — |
| Quantity | INTEGER | yes | — | — |
| Title | TEXT | yes | — | — |
| ExpiresUtc | INTEGER | yes | — | — |
| MaxRedemptions | INTEGER | yes | — | — |
| RedeemedCount | INTEGER | yes | — | 0 |
| CreatedUtc | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_ShopGiftCodes_1 (Digest) UNIQUE

## Static SQL read/write/migration candidates (7)
- READ — [Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs:153](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs#L153) — `Jondo.Unity.Server.Managers.ShopGiftCodeStore.Redeem(long, string?)` — `JOIN ShopGiftCodes`
- READ — [Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs:162](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs#L162) — `Jondo.Unity.Server.Managers.ShopGiftCodeStore.Redeem(long, string?)` — `FROM ShopGiftCodes`
- WRITE — [Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs:121](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs#L121) — `Jondo.Unity.Server.Managers.ShopGiftCodeStore.Issue(int, int, int, string?, System.DateTimeOffset)` — `INSERT INTO ShopGiftCodes`
- WRITE — [Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs:174](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs#L174) — `Jondo.Unity.Server.Managers.ShopGiftCodeStore.Redeem(long, string?)` — `UPDATE ShopGiftCodes`
- DDL — [Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs:57](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs#L57) — `Jondo.Unity.Server.Managers.ShopGiftCodeStore.EnsureSchema()` — `CREATE TABLE IF NOT EXISTS ShopGiftCodes`
- READ — [Jondo.Unity.Tests/Economy/ShopGiftCodeTests.cs:45](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopGiftCodeTests.cs#L45) — `Jondo.Unity.Tests.Economy.ShopGiftCodeTests.Redeemed()` (test source; not executed) — `FROM ShopGiftCodes`
- READ — [Jondo.Unity.Tests/Economy/ShopGiftCodeTests.cs:58](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopGiftCodeTests.cs#L58) — `Jondo.Unity.Tests.Economy.ShopGiftCodeTests.Only_one_gift_per_account_and_expired_receipts_still_replay()` (test source; not executed) — `FROM ShopGiftCodes`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("ShopGiftCodes");
SELECT COUNT(*) FROM "ShopGiftCodes";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
