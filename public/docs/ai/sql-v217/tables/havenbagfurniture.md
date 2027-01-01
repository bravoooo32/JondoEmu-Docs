# HavenBagFurniture — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./havenbagfurniture.json) | [all static SQL references](../references/havenbagfurniture.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| ThemeId | INTEGER | yes | 2 | — |
| Cell | INTEGER | yes | 3 | — |
| TypeId | INTEGER | yes | — | — |
| Orientation | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_HavenBagFurniture_1 (CharacterId, ThemeId, Cell) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/HavenBagStore.cs:53](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L53) — `Jondo.Unity.Server.Managers.HavenBagStore.Initialize()`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:35](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L35) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.ShopAccountServicesTests()` (test source; not executed)
- CREATE — [Jondo.Unity.Tests/Launcher/AccountServicesEndToEndTests.cs:202](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Launcher/AccountServicesEndToEndTests.cs#L202) — `Jondo.Unity.Tests.Launcher.AccountServicesEndToEndTests.PrivateFixture.PrivateFixture()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Data | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/Economy/ShopStoreTests.cs:430](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopStoreTests.cs#L430) — `Jondo.Unity.Tests.Economy.ShopStoreTests.Haven_bag_unlocks_import_existing_decorations_and_refuse_a_second_theme_purchase()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | — | — |
| ThemeId | INTEGER | no | — | — |
| Cell | INTEGER | no | — | — |
| TypeId | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (13)
- READ — [Jondo.Unity.Server/Managers/HavenBagStore.cs:315](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L315) — `Jondo.Unity.Server.Managers.HavenBagStore.FurnitureOf(long, int)` — `FROM HavenBagFurniture`
- WRITE — [Jondo.Unity.Server/Managers/HavenBagStore.cs:352](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L352) — `Jondo.Unity.Server.Managers.HavenBagStore.SaveFurniture(long, int, System.Collections.Generic.IEnumerable<Jondo.Unity.Server.Managers.HavenBagStore.Furniture>)` — `DELETE FROM HavenBagFurniture`
- WRITE — [Jondo.Unity.Server/Managers/HavenBagStore.cs:360](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L360) — `Jondo.Unity.Server.Managers.HavenBagStore.SaveFurniture(long, int, System.Collections.Generic.IEnumerable<Jondo.Unity.Server.Managers.HavenBagStore.Furniture>)` — `INSERT OR REPLACE INTO HavenBagFurniture`
- DDL — [Jondo.Unity.Server/Managers/HavenBagStore.cs:53](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L53) — `Jondo.Unity.Server.Managers.HavenBagStore.Initialize()` — `CREATE TABLE IF NOT EXISTS HavenBagFurniture`
- DDL — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:35](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L35) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.ShopAccountServicesTests()` (test source; not executed) — `CREATE TABLE HavenBagFurniture`
- WRITE — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:98](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L98) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.CreateArchive(int, int)` (test source; not executed) — `INSERT INTO HavenBagFurniture`
- READ — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:242](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L242) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.Restore_uses_the_original_id_and_preserves_progress_inventory_effects_and_binary_values()` (test source; not executed) — `FROM HavenBagFurniture`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("HavenBagFurniture");
SELECT COUNT(*) FROM "HavenBagFurniture";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
