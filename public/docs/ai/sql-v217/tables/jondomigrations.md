# JondoMigrations — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./jondomigrations.json) | [all static SQL references](../references/jondomigrations.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Database/Migrations/20261112-character-colors.sql:53](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/20261112-character-colors.sql#L53)
- CREATE — [Jondo.Unity.Server/Database/Migrations/AccountJobsPerServerMigration.cs:26](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/AccountJobsPerServerMigration.cs#L26) — `Jondo.Unity.Server.Database.Migrations.AccountJobsPerServerMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection, int)`
- CREATE — [Jondo.Unity.Server/Database/Migrations/ColorPalettePalettesMigration.cs:26](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/ColorPalettePalettesMigration.cs#L26) — `Jondo.Unity.Server.Database.Migrations.ColorPalettePalettesMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection)`
- CREATE — [Jondo.Unity.Server/Database/Migrations/InventoryBoxesMigration.cs:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/InventoryBoxesMigration.cs#L23) — `Jondo.Unity.Server.Database.Migrations.InventoryBoxesMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Name | TEXT | no | 1 | — |
| AppliedAt | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_JondoMigrations_1 (Name) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/CharacterColorsMigrationTests.cs:226](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/CharacterColorsMigrationTests.cs#L226) — `Jondo.Unity.Server.Tests.CharacterColorsMigrationTests.Completion_marker_failure_restores_the_original_schema_and_data()` (test source; not executed)
- CREATE — [Jondo.Unity.Server.Tests/ColorPaletteMigrationTests.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ColorPaletteMigrationTests.cs#L19) — `Jondo.Unity.Server.Tests.ColorPaletteMigrationTests.Migration_creates_both_palette_tables_and_records_completion_marker()` (test source; not executed)
- CREATE — [Jondo.Unity.Server.Tests/ColorPaletteMigrationTests.cs:45](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ColorPaletteMigrationTests.cs#L45) — `Jondo.Unity.Server.Tests.ColorPaletteMigrationTests.Migration_failure_rolls_back_and_does_not_record_completion()` (test source; not executed)
- CREATE — [Jondo.Unity.Server.Tests/ShortcutRowsMigrationTests.cs:49](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShortcutRowsMigrationTests.cs#L49) — `Jondo.Unity.Server.Tests.ShortcutRowsMigrationTests.Bad_second_slot_preserves_original_bytes_and_ledger_for_retry(string)` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Name | TEXT | no | 1 | — |
| AppliedAt | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_JondoMigrations_1 (Name) UNIQUE

## Static SQL read/write/migration candidates (36)
- READ — [Jondo.Unity.Server/Database/Migrations/AccountJobsPerServerMigration.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/AccountJobsPerServerMigration.cs#L34) — `Jondo.Unity.Server.Database.Migrations.AccountJobsPerServerMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection, int)` — `FROM JondoMigrations`
- READ — [Jondo.Unity.Server/Database/Migrations/CharacterColorsMigration.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/CharacterColorsMigration.cs#L34) — `Jondo.Unity.Server.Database.Migrations.CharacterColorsMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM JondoMigrations`
- READ — [Jondo.Unity.Server/Database/Migrations/ColorPalettePalettesMigration.cs:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/ColorPalettePalettesMigration.cs#L27) — `Jondo.Unity.Server.Database.Migrations.ColorPalettePalettesMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM JondoMigrations`
- WRITE — [Jondo.Unity.Server/Database/Migrations/20261112-character-colors.sql:58](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/20261112-character-colors.sql#L58) — `INSERT INTO JondoMigrations`
- WRITE — [Jondo.Unity.Server/Database/Migrations/AccountJobsPerServerMigration.cs:60](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/AccountJobsPerServerMigration.cs#L60) — `Jondo.Unity.Server.Database.Migrations.AccountJobsPerServerMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection, int)` — `INSERT INTO JondoMigrations`
- WRITE — [Jondo.Unity.Server/Database/Migrations/ColorPalettePalettesMigration.cs:46](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/ColorPalettePalettesMigration.cs#L46) — `Jondo.Unity.Server.Database.Migrations.ColorPalettePalettesMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection)` — `INSERT INTO JondoMigrations`
- DDL — [Jondo.Unity.Server/Database/Migrations/20261112-character-colors.sql:53](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/20261112-character-colors.sql#L53) — `CREATE TABLE IF NOT EXISTS JondoMigrations`
- DDL — [Jondo.Unity.Server/Database/Migrations/AccountJobsPerServerMigration.cs:26](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/AccountJobsPerServerMigration.cs#L26) — `Jondo.Unity.Server.Database.Migrations.AccountJobsPerServerMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection, int)` — `CREATE TABLE IF NOT EXISTS JondoMigrations`
- DDL — [Jondo.Unity.Server/Database/Migrations/ColorPalettePalettesMigration.cs:26](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/ColorPalettePalettesMigration.cs#L26) — `Jondo.Unity.Server.Database.Migrations.ColorPalettePalettesMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS JondoMigrations`
- READ — [Jondo.Unity.Server.Tests/CharacterColorsMigrationTests.cs:46](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/CharacterColorsMigrationTests.cs#L46) — `Jondo.Unity.Server.Tests.CharacterColorsMigrationTests.Migration_preserves_palettes_removes_the_blob_and_records_one_completion()` (test source; not executed) — `FROM JondoMigrations`
- READ — [Jondo.Unity.Server.Tests/CharacterColorsMigrationTests.cs:47](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/CharacterColorsMigrationTests.cs#L47) — `Jondo.Unity.Server.Tests.CharacterColorsMigrationTests.Migration_preserves_palettes_removes_the_blob_and_records_one_completion()` (test source; not executed) — `FROM JondoMigrations`
- READ — [Jondo.Unity.Server.Tests/CharacterColorsMigrationTests.cs:65](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/CharacterColorsMigrationTests.cs#L65) — `Jondo.Unity.Server.Tests.CharacterColorsMigrationTests.Historical_seed_palettes_survive_migration_and_restart(string)` (test source; not executed) — `FROM JondoMigrations`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("JondoMigrations");
SELECT COUNT(*) FROM "JondoMigrations";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
