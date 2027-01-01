# CharacterColorPalettes — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./charactercolorpalettes.json) | [all static SQL references](../references/charactercolorpalettes.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Database/Migrations/ColorPalettePalettesMigration.cs:40](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/ColorPalettePalettesMigration.cs#L40) — `Jondo.Unity.Server.Database.Migrations.ColorPalettePalettesMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| PaletteIndex | INTEGER | yes | 2 | — |
| ColorsJson | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterColorPalettes_1 (CharacterId, PaletteIndex) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/ColorPaletteManager.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ColorPaletteManager.cs#L59) — `Jondo.Unity.Server.Managers.ColorPaletteManager.GetPalettesDirect(Microsoft.Data.Sqlite.SqliteConnection, long)` — `FROM CharacterColorPalettes`
- WRITE — [Jondo.Unity.Server/Managers/ColorPaletteManager.cs:45](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ColorPaletteManager.cs#L45) — `Jondo.Unity.Server.Managers.ColorPaletteManager.SavePaletteDirect(Microsoft.Data.Sqlite.SqliteConnection, long, int, int[])` — `INSERT INTO CharacterColorPalettes`
- DDL — [Jondo.Unity.Server/Database/Migrations/ColorPalettePalettesMigration.cs:40](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/ColorPalettePalettesMigration.cs#L40) — `Jondo.Unity.Server.Database.Migrations.ColorPalettePalettesMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS CharacterColorPalettes`
- READ — [Jondo.Unity.Tests/Social/ShopRemodelTests.cs:87](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Social/ShopRemodelTests.cs#L87) — `Jondo.Unity.Tests.Social.ShopRemodelTests.Class_change_keeps_progression_scrolls_inventory_and_palettes_but_resets_class_state(int)` (test source; not executed) — `FROM CharacterColorPalettes`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterColorPalettes");
SELECT COUNT(*) FROM "CharacterColorPalettes";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
