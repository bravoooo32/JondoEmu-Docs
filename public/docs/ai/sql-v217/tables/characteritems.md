# CharacterItems — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./characteritems.json) | [all static SQL references](../references/characteritems.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| CharacterId | INTEGER | yes | — | — |
| Uid | INTEGER | yes | — | — |
| Gid | INTEGER | yes | — | — |
| Quantity | INTEGER | yes | — | 1 |
| Position | INTEGER | yes | — | 63 |
| Effects | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: idx_items_character (CharacterId); idx_items_uid (Uid) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:304](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L304) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/InventoryBoxesMigrationTests.cs:36](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/InventoryBoxesMigrationTests.cs#L36) — `Jondo.Unity.Server.Tests.InventoryBoxesMigrationTests.Open()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Uid | INTEGER | no | 1 | — |
| CharacterId | INTEGER | no | — | — |
| Quantity | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:30](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L30) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.ShopAccountServicesTests()` (test source; not executed)
- CREATE — [Jondo.Unity.Tests/Economy/ShopHttpApiTests.cs:365](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopHttpApiTests.cs#L365) — `Jondo.Unity.Tests.Economy.ShopHttpApiTests.Paid_native_retry_recovers_original_receipt_contents_after_catalogue_change_or_removal_and_expiry(bool)` (test source; not executed)
- CREATE — [Jondo.Unity.Tests/Economy/ShopStoreTests.cs:26](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopStoreTests.cs#L26) — `Jondo.Unity.Tests.Economy.ShopStoreTests.ShopStoreTests()` (test source; not executed)
- CREATE — [Jondo.Unity.Tests/Launcher/AccountServicesEndToEndTests.cs:197](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Launcher/AccountServicesEndToEndTests.cs#L197) — `Jondo.Unity.Tests.Launcher.AccountServicesEndToEndTests.PrivateFixture.PrivateFixture()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Uid | INTEGER | no | 1 | — |
| CharacterId | INTEGER | yes | — | — |
| Gid | INTEGER | yes | — | — |
| Quantity | INTEGER | yes | — | — |
| Position | INTEGER | yes | — | — |
| Effects | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

Additional variants: see [JSON](./characteritems.json).
## Verified lifecycle notes
- SaveItemPosition updates Position and optionally Effects only where both Uid AND CharacterId match. A server-side modification must preserve ownership and synchronize runtime equipment state; do not identify a row by template alone. [Source](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L4173)

## Static SQL read/write/migration candidates (281)
- READ — [Jondo.Unity.Server/Handlers/OfferingHandler.cs:77](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/OfferingHandler.cs#L77) — `Jondo.Unity.Server.Handlers.OfferingHandler.Exchange(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.Managers.Equipment.Item, int, int)` — `FROM CharacterItems`
- READ — [Jondo.Unity.Server/Managers/AccountServicesStore.cs:423](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountServicesStore.cs#L423) — `Jondo.Unity.Server.Managers.AccountServicesStore.Coins(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, long)` — `FROM CharacterItems`
- READ — [Jondo.Unity.Server/Managers/AccountServicesStore.cs:444](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountServicesStore.cs#L444) — `Jondo.Unity.Server.Managers.AccountServicesStore.Spend(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, long, Jondo.Unity.Server.Managers.ShopCurrency, long)` — `FROM CharacterItems`
- WRITE — [Jondo.Unity.Server/Handlers/OfferingHandler.cs:75](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/OfferingHandler.cs#L75) — `Jondo.Unity.Server.Handlers.OfferingHandler.Exchange(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.Managers.Equipment.Item, int, int)` — `DELETE FROM CharacterItems`
- WRITE — [Jondo.Unity.Server/Handlers/OfferingHandler.cs:75](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/OfferingHandler.cs#L75) — `Jondo.Unity.Server.Handlers.OfferingHandler.Exchange(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.Managers.Equipment.Item, int, int)` — `UPDATE CharacterItems`
- WRITE — [Jondo.Unity.Server/Handlers/OfferingHandler.cs:79](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/OfferingHandler.cs#L79) — `Jondo.Unity.Server.Handlers.OfferingHandler.Exchange(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.Managers.Equipment.Item, int, int)` — `INSERT INTO CharacterItems`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:304](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L304) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS CharacterItems`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:344](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L344) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `ALTER TABLE CharacterItems`
- MIGRATION — [Jondo.Unity.Server/Managers/DatabaseManager.cs:344](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L344) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `ADD Effects TEXT`
- INDEX — [Jondo.Unity.Server/Managers/DatabaseManager.cs:323](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L323) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE UNIQUE INDEX IF NOT EXISTS idx_items_uid ON CharacterItems(Uid)`
- INDEX — [Jondo.Unity.Server/Managers/DatabaseManager.cs:328](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L328) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE INDEX IF NOT EXISTS idx_items_character ON CharacterItems(CharacterId)`
- INDEX — [Jondo.Unity.Server/Managers/DatabaseManager.cs:4249](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L4249) — `Jondo.Unity.Server.DatabaseManager.SeedInventory(long, System.Collections.Generic.List<Jondo.Unity.Server.PlayerItem>)` — `CREATE UNIQUE INDEX IF NOT EXISTS idx_items_uid ON CharacterItems(Uid)`
- WRITE — [Jondo.Unity.Replay.Tests/QuestReplay.cs:311](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Replay.Tests/QuestReplay.cs#L311) (test source; not executed) — `DELETE FROM CharacterItems`
- WRITE — [Jondo.Unity.Server.Tests/InventoryBoxesMigrationTests.cs:25](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/InventoryBoxesMigrationTests.cs#L25) — `Jondo.Unity.Server.Tests.InventoryBoxesMigrationTests.An_item_deleted_by_any_statement_leaves_its_boxes_and_one_only_changed_stays()` (test source; not executed) — `INSERT INTO CharacterItems`
- WRITE — [Jondo.Unity.Server.Tests/InventoryBoxesMigrationTests.cs:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/InventoryBoxesMigrationTests.cs#L27) — `Jondo.Unity.Server.Tests.InventoryBoxesMigrationTests.An_item_deleted_by_any_statement_leaves_its_boxes_and_one_only_changed_stays()` (test source; not executed) — `UPDATE CharacterItems`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterItems");
SELECT COUNT(*) FROM "CharacterItems";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
