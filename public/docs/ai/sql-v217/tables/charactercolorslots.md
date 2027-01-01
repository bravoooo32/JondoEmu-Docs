# CharacterColorSlots — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./charactercolorslots.json) | [all static SQL references](../references/charactercolorslots.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Database/Migrations/ColorPalettePalettesMigration.cs:36](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/ColorPalettePalettesMigration.cs#L36) — `Jondo.Unity.Server.Database.Migrations.ColorPalettePalettesMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| SlotsUnlocked | INTEGER | yes | — | 1 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (5)
- READ — [Jondo.Unity.Server/Managers/ColorPaletteManager.cs:77](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ColorPaletteManager.cs#L77) — `Jondo.Unity.Server.Managers.ColorPaletteManager.GetSlotsUnlockedDirect(Microsoft.Data.Sqlite.SqliteConnection, long)` — `FROM CharacterColorSlots`
- WRITE — [Jondo.Unity.Server/Managers/ColorPaletteManager.cs:91](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ColorPaletteManager.cs#L91) — `Jondo.Unity.Server.Managers.ColorPaletteManager.TryUnlockNextSlotDirect(Microsoft.Data.Sqlite.SqliteConnection, long)` — `INSERT INTO CharacterColorSlots`
- DDL — [Jondo.Unity.Server/Database/Migrations/ColorPalettePalettesMigration.cs:36](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/ColorPalettePalettesMigration.cs#L36) — `Jondo.Unity.Server.Database.Migrations.ColorPalettePalettesMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS CharacterColorSlots`
- WRITE — [Jondo.Unity.Server.Tests/ColorPaletteCollectionTests.cs:46](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ColorPaletteCollectionTests.cs#L46) — `Jondo.Unity.Server.Tests.ColorPaletteCollectionTests.Maximum_unlocked_palette_slots_is_strictly_capped_at_twenty()` (test source; not executed) — `INSERT INTO CharacterColorSlots`
- WRITE — [Jondo.Unity.Server.Tests/ColorPaletteCollectionTests.cs:173](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ColorPaletteCollectionTests.cs#L173) — `Jondo.Unity.Server.Tests.ColorPaletteCollectionTests.A_gap_between_saved_slots_is_skipped_and_the_later_palettes_are_still_listed()` (test source; not executed) — `INSERT INTO CharacterColorSlots`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterColorSlots");
SELECT COUNT(*) FROM "CharacterColorSlots";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
