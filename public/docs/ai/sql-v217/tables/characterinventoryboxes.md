# CharacterInventoryBoxes — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characterinventoryboxes.json) | [all static SQL references](../references/characterinventoryboxes.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Database/Migrations/InventoryBoxesMigration.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/InventoryBoxesMigration.cs#L32) — `Jondo.Unity.Server.Database.Migrations.InventoryBoxesMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Uuid | TEXT | yes | 1 | — |
| CharacterId | INTEGER | yes | — | — |
| Place | INTEGER | yes | — | — |
| Name | TEXT | yes | — | — |
| Picto | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterInventoryBoxes_2 (CharacterId, Place) UNIQUE; sqlite_autoindex_CharacterInventoryBoxes_1 (Uuid) UNIQUE

## Static SQL read/write/migration candidates (9)
- READ — [Jondo.Unity.Server/Managers/InventoryBoxes.cs:29](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/InventoryBoxes.cs#L29) — `Jondo.Unity.Server.Managers.InventoryBoxes.Of(long)` — `FROM CharacterInventoryBoxes`
- READ — [Jondo.Unity.Server/Managers/InventoryBoxes.cs:57](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/InventoryBoxes.cs#L57) — `Jondo.Unity.Server.Managers.InventoryBoxes.Create(long, string, int)` — `FROM CharacterInventoryBoxes`
- READ — [Jondo.Unity.Server/Managers/InventoryBoxes.cs:106](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/InventoryBoxes.cs#L106) — `Jondo.Unity.Server.Managers.InventoryBoxes.Move(long, System.Collections.Generic.IEnumerable<(int Item, string Box)>, string)` — `FROM CharacterInventoryBoxes`
- WRITE — [Jondo.Unity.Server/Managers/InventoryBoxes.cs:56](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/InventoryBoxes.cs#L56) — `Jondo.Unity.Server.Managers.InventoryBoxes.Create(long, string, int)` — `INSERT INTO CharacterInventoryBoxes`
- WRITE — [Jondo.Unity.Server/Managers/InventoryBoxes.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/InventoryBoxes.cs#L71) — `Jondo.Unity.Server.Managers.InventoryBoxes.Update(long, string, string, int)` — `UPDATE CharacterInventoryBoxes`
- WRITE — [Jondo.Unity.Server/Managers/InventoryBoxes.cs:86](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/InventoryBoxes.cs#L86) — `Jondo.Unity.Server.Managers.InventoryBoxes.Delete(long, string)` — `DELETE FROM CharacterInventoryBoxes`
- DDL — [Jondo.Unity.Server/Database/Migrations/InventoryBoxesMigration.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/InventoryBoxesMigration.cs#L32) — `Jondo.Unity.Server.Database.Migrations.InventoryBoxesMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE CharacterInventoryBoxes`
- WRITE — [Jondo.Unity.Server.Tests/InventoryBoxesMigrationTests.cs:15](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/InventoryBoxesMigrationTests.cs#L15) — `Jondo.Unity.Server.Tests.InventoryBoxesMigrationTests.It_is_applied_once_and_keeps_what_was_saved_since()` (test source; not executed) — `INSERT INTO CharacterInventoryBoxes`
- READ — [Jondo.Unity.Server.Tests/InventoryBoxesMigrationTests.cs:17](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/InventoryBoxesMigrationTests.cs#L17) — `Jondo.Unity.Server.Tests.InventoryBoxesMigrationTests.It_is_applied_once_and_keeps_what_was_saved_since()` (test source; not executed) — `FROM CharacterInventoryBoxes`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterInventoryBoxes");
SELECT COUNT(*) FROM "CharacterInventoryBoxes";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
