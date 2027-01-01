# CharacterInventoryBoxItems — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characterinventoryboxitems.json) | [all static SQL references](../references/characterinventoryboxitems.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Database/Migrations/InventoryBoxesMigration.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/InventoryBoxesMigration.cs#L39) — `Jondo.Unity.Server.Database.Migrations.InventoryBoxesMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| ItemUid | INTEGER | yes | 1 | — |
| BoxUuid | TEXT | yes | 2 | — |
| CharacterId | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterInventoryBoxItems_1 (ItemUid, BoxUuid) UNIQUE

## Static SQL read/write/migration candidates (9)
- READ — [Jondo.Unity.Server/Managers/InventoryBoxes.cs:30](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/InventoryBoxes.cs#L30) — `Jondo.Unity.Server.Managers.InventoryBoxes.Of(long)` — `JOIN CharacterInventoryBoxItems`
- WRITE — [Jondo.Unity.Server/Database/Migrations/InventoryBoxesMigration.cs:47](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/InventoryBoxesMigration.cs#L47) — `Jondo.Unity.Server.Database.Migrations.InventoryBoxesMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection)` — `DELETE FROM CharacterInventoryBoxItems`
- WRITE — [Jondo.Unity.Server/Managers/InventoryBoxes.cs:83](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/InventoryBoxes.cs#L83) — `Jondo.Unity.Server.Managers.InventoryBoxes.Delete(long, string)` — `DELETE FROM CharacterInventoryBoxItems`
- WRITE — [Jondo.Unity.Server/Managers/InventoryBoxes.cs:94](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/InventoryBoxes.cs#L94) — `Jondo.Unity.Server.Managers.InventoryBoxes.Put(long, System.Collections.Generic.IEnumerable<(int Item, string Box)>)` — `INSERT OR IGNORE INTO CharacterInventoryBoxItems`
- DDL — [Jondo.Unity.Server/Database/Migrations/InventoryBoxesMigration.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/InventoryBoxesMigration.cs#L39) — `Jondo.Unity.Server.Database.Migrations.InventoryBoxesMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE CharacterInventoryBoxItems`
- INDEX — [Jondo.Unity.Server/Database/Migrations/InventoryBoxesMigration.cs:44](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/InventoryBoxesMigration.cs#L44) — `Jondo.Unity.Server.Database.Migrations.InventoryBoxesMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE INDEX idx_inventory_box_items_character ON CharacterInventoryBoxItems(CharacterId)`
- WRITE — [Jondo.Unity.Server.Tests/InventoryBoxesMigrationTests.cs:26](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/InventoryBoxesMigrationTests.cs#L26) — `Jondo.Unity.Server.Tests.InventoryBoxesMigrationTests.An_item_deleted_by_any_statement_leaves_its_boxes_and_one_only_changed_stays()` (test source; not executed) — `INSERT INTO CharacterInventoryBoxItems`
- READ — [Jondo.Unity.Server.Tests/InventoryBoxesMigrationTests.cs:29](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/InventoryBoxesMigrationTests.cs#L29) — `Jondo.Unity.Server.Tests.InventoryBoxesMigrationTests.An_item_deleted_by_any_statement_leaves_its_boxes_and_one_only_changed_stays()` (test source; not executed) — `FROM CharacterInventoryBoxItems`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterInventoryBoxItems");
SELECT COUNT(*) FROM "CharacterInventoryBoxItems";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
