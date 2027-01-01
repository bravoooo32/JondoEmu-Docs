# HavenBag — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./havenbag.json) | [all static SQL references](../references/havenbag.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| ThemeId | INTEGER | yes | — | 1 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/HavenBagStore.cs:49](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L49) — `Jondo.Unity.Server.Managers.HavenBagStore.Initialize()`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
### Test fixture
- CREATE — [Jondo.Unity.Tests/Economy/ShopStoreTests.cs:428](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopStoreTests.cs#L428) — `Jondo.Unity.Tests.Economy.ShopStoreTests.Haven_bag_unlocks_import_existing_decorations_and_refuse_a_second_theme_purchase()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| ThemeId | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (14)
- READ — [Jondo.Unity.Server/Managers/HavenBagStore.cs:170](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L170) — `Jondo.Unity.Server.Managers.HavenBagStore.CurrentRoom(long)` — `FROM HavenBag`
- READ — [Jondo.Unity.Server/Managers/HavenBagStore.cs:189](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L189) — `Jondo.Unity.Server.Managers.HavenBagStore.EntryOf(long)` — `FROM HavenBag`
- READ — [Jondo.Unity.Server/Managers/HavenBagStore.cs:225](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L225) — `Jondo.Unity.Server.Managers.HavenBagStore.SharedOf(long)` — `FROM HavenBag`
- WRITE — [Jondo.Unity.Server/Managers/HavenBagStore.cs:202](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L202) — `Jondo.Unity.Server.Managers.HavenBagStore.SetEntry(long, long, int)` — `INSERT INTO HavenBag`
- WRITE — [Jondo.Unity.Server/Managers/HavenBagStore.cs:237](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L237) — `Jondo.Unity.Server.Managers.HavenBagStore.SetShared(long, int)` — `INSERT INTO HavenBag`
- WRITE — [Jondo.Unity.Server/Managers/HavenBagStore.cs:242](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L242) — `Jondo.Unity.Server.Managers.HavenBagStore.SetCurrentRoom(long, int)` — `INSERT INTO HavenBag`
- DDL — [Jondo.Unity.Server/Managers/HavenBagStore.cs:49](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L49) — `Jondo.Unity.Server.Managers.HavenBagStore.Initialize()` — `CREATE TABLE IF NOT EXISTS HavenBag`
- DDL — [Jondo.Unity.Server/Managers/HavenBagStore.cs:86](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L86) — `Jondo.Unity.Server.Managers.HavenBagStore.Initialize()` — `ALTER TABLE HavenBag`
- MIGRATION — [Jondo.Unity.Server/Managers/HavenBagStore.cs:86](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L86) — `Jondo.Unity.Server.Managers.HavenBagStore.Initialize()` — `ADD COLUMN {column} {type}`
- DDL — [Jondo.Unity.Tests/Economy/ShopStoreTests.cs:428](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopStoreTests.cs#L428) — `Jondo.Unity.Tests.Economy.ShopStoreTests.Haven_bag_unlocks_import_existing_decorations_and_refuse_a_second_theme_purchase()` (test source; not executed) — `CREATE TABLE HavenBag`
- WRITE — [Jondo.Unity.Tests/Economy/ShopStoreTests.cs:431](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopStoreTests.cs#L431) — `Jondo.Unity.Tests.Economy.ShopStoreTests.Haven_bag_unlocks_import_existing_decorations_and_refuse_a_second_theme_purchase()` (test source; not executed) — `INSERT INTO HavenBag`
- WRITE — [Jondo.Unity.Tests/World/HavenBagHarvestTests.cs:207](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/HavenBagHarvestTests.cs#L207) — `Jondo.Unity.Tests.World.HavenBagHarvestTests.Forget()` (test source; not executed) — `DELETE FROM HavenBag`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("HavenBag");
SELECT COUNT(*) FROM "HavenBag";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
