# StorageItems — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./storageitems.json) | [all static SQL references](../references/storageitems.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Uid | INTEGER | no | 1 | — |
| Storage | TEXT | yes | — | — |
| Gid | INTEGER | yes | — | — |
| Quantity | INTEGER | yes | — | 1 |
| Effects | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: StorageItemsByStorage (Storage)

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/StorageStacks.cs:167](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/StorageStacks.cs#L167) — `Jondo.Unity.Server.Managers.StorageStacks.EnsureTables()`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (7)
- WRITE — [Jondo.Unity.Server/Managers/HouseStore.cs:317](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L317) — `Jondo.Unity.Server.Managers.HouseStore.MoveToTheirDoors()` — `UPDATE StorageItems`
- WRITE — [Jondo.Unity.Server/Managers/HouseStore.cs:319](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L319) — `Jondo.Unity.Server.Managers.HouseStore.MoveToTheirDoors()` — `UPDATE StorageItems`
- DDL — [Jondo.Unity.Server/Managers/StorageStacks.cs:167](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/StorageStacks.cs#L167) — `Jondo.Unity.Server.Managers.StorageStacks.EnsureTables()` — `CREATE TABLE IF NOT EXISTS StorageItems`
- INDEX — [Jondo.Unity.Server/Managers/StorageStacks.cs:174](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/StorageStacks.cs#L174) — `Jondo.Unity.Server.Managers.StorageStacks.EnsureTables()` — `CREATE INDEX IF NOT EXISTS StorageItemsByStorage ON StorageItems (Storage)`
- WRITE — [Jondo.Unity.Tests/Economy/MarketplaceStorageTests.cs:109](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MarketplaceStorageTests.cs#L109) — `Jondo.Unity.Tests.Economy.MarketplaceStorageTests.Seller.Clean()` (test source; not executed) — `DELETE FROM StorageItems`
- WRITE — [Jondo.Unity.Tests/Economy/WorkshopStorageTests.cs:79](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/WorkshopStorageTests.cs#L79) — `Jondo.Unity.Tests.Economy.WorkshopStorageTests.Crafter.Clean()` (test source; not executed) — `DELETE FROM StorageItems`
- WRITE — [Jondo.Unity.Tests/World/HouseTests.cs:343](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/HouseTests.cs#L343) — `Jondo.Unity.Tests.World.HouseTests.Selling_hands_the_money_and_the_chests_to_the_seller_s_bank()` (test source; not executed) — `INSERT INTO StorageItems`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("StorageItems");
SELECT COUNT(*) FROM "StorageItems";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
