# AccountGifts — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./accountgifts.json) | [all static SQL references](../references/accountgifts.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Gifts.cs:364](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Gifts.cs#L364) — `Jondo.Unity.Server.Managers.Gifts.EnsureTable()`
- CREATE — [Jondo.Unity.Server/Managers/ShopStore.cs:73](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L73) — `Jondo.Unity.Server.Managers.ShopStore.EnsureSchema()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| Gid | INTEGER | yes | — | — |
| Quantity | INTEGER | yes | — | — |
| Title | TEXT | yes | — | — |
| Description | TEXT | yes | — | — |
| Created | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs:52](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs#L52) — `Jondo.Unity.Server.Managers.ShopGiftCodeStore.EnsureSchema()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| Gid | INTEGER | yes | — | — |
| Quantity | INTEGER | yes | — | — |
| Title | TEXT | yes | — | — |
| Description | TEXT | yes | — | — |
| Created | INTEGER | yes | — | — |
| BindingDays | INTEGER | no | — | — |
| AccountBound | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (33)
- READ — [Jondo.Unity.Server/Managers/Gifts.cs:159](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Gifts.cs#L159) — `Jondo.Unity.Server.Managers.Gifts.Of(long)` — `FROM AccountGifts`
- READ — [Jondo.Unity.Server/Managers/Gifts.cs:246](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Gifts.cs#L246) — `Jondo.Unity.Server.Managers.Gifts.Claim(long, int, long)` — `FROM AccountGifts`
- WRITE — [Jondo.Unity.Server/Managers/Gifts.cs:138](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Gifts.cs#L138) — `Jondo.Unity.Server.Managers.Gifts.Insert(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, long, int, int, string, string)` — `INSERT INTO AccountGifts`
- WRITE — [Jondo.Unity.Server/Managers/Gifts.cs:190](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Gifts.cs#L190) — `Jondo.Unity.Server.Managers.Gifts.Take(long, int)` — `DELETE FROM AccountGifts`
- WRITE — [Jondo.Unity.Server/Managers/Gifts.cs:301](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Gifts.cs#L301) — `Jondo.Unity.Server.Managers.Gifts.Claim(long, int, long)` — `DELETE FROM AccountGifts`
- DDL — [Jondo.Unity.Server/Managers/Gifts.cs:349](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Gifts.cs#L349) — `Jondo.Unity.Server.Managers.Gifts.EnsureBindingColumns(Microsoft.Data.Sqlite.SqliteConnection)` — `ALTER TABLE AccountGifts`
- DDL — [Jondo.Unity.Server/Managers/Gifts.cs:364](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Gifts.cs#L364) — `Jondo.Unity.Server.Managers.Gifts.EnsureTable()` — `CREATE TABLE IF NOT EXISTS AccountGifts`
- DDL — [Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs:52](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs#L52) — `Jondo.Unity.Server.Managers.ShopGiftCodeStore.EnsureSchema()` — `CREATE TABLE IF NOT EXISTS AccountGifts`
- MIGRATION — [Jondo.Unity.Server/Managers/Gifts.cs:349](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Gifts.cs#L349) — `Jondo.Unity.Server.Managers.Gifts.EnsureBindingColumns(Microsoft.Data.Sqlite.SqliteConnection)` — `ADD COLUMN {name} {definition}`
- WRITE — [Jondo.Unity.Tests/Economy/ShopGiftDeliveryTests.cs:217](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopGiftDeliveryTests.cs#L217) — `Jondo.Unity.Tests.Economy.ShopGiftDeliveryTests.A_late_claim_and_its_retry_keep_the_original_orders_binding_date()` (test source; not executed) — `UPDATE AccountGifts`
- READ — [Jondo.Unity.Tests/Economy/ShopHttpApiTests.cs:411](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopHttpApiTests.cs#L411) — `Jondo.Unity.Tests.Economy.ShopHttpApiTests.Paid_native_retry_recovers_original_receipt_contents_after_catalogue_change_or_removal_and_expiry(bool)` (test source; not executed) — `FROM AccountGifts`
- READ — [Jondo.Unity.Tests/Economy/ShopHttpApiTests.cs:413](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopHttpApiTests.cs#L413) — `Jondo.Unity.Tests.Economy.ShopHttpApiTests.Paid_native_retry_recovers_original_receipt_contents_after_catalogue_change_or_removal_and_expiry(bool)` (test source; not executed) — `FROM AccountGifts`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AccountGifts");
SELECT COUNT(*) FROM "AccountGifts";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
