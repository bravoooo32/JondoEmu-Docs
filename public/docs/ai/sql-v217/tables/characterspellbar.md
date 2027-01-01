# CharacterSpellBar — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./characterspellbar.json) | [all static SQL references](../references/characterspellbar.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| Slot | INTEGER | yes | 2 | — |
| SpellId | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterSpellBar_1 (CharacterId, Slot) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:513](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L513) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/WeaponOnSpellBarMigrationTests.cs:48](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/WeaponOnSpellBarMigrationTests.cs#L48) — `Jondo.Unity.Server.Tests.WeaponOnSpellBarMigrationTests.Open()` (test source; not executed)
- CREATE — [Jondo.Unity.Server.Tests/WeaponShortcutBarTests.cs:22](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/WeaponShortcutBarTests.cs#L22) — `Jondo.Unity.Server.Tests.WeaponShortcutBarTests.WeaponShortcutBarTests()` (test source; not executed)

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
### Test fixture
- CREATE — [Jondo.Unity.Tests/Economy/AscensionSeedTests.cs:65](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/AscensionSeedTests.cs#L65) — `Jondo.Unity.Tests.Economy.AscensionSeedTests.Only_one_owned_seed_is_spent_and_old_gear_survives()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | — | no | — | — |
| Slot | — | no | — | — |
| SpellId | — | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (17)
- READ — [Jondo.Unity.Server/Database/Migrations/WeaponOnSpellBarMigration.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/WeaponOnSpellBarMigration.cs#L38) — `Jondo.Unity.Server.Database.Migrations.WeaponOnSpellBarMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM CharacterSpellBar`
- READ — [Jondo.Unity.Server/Managers/SpellChoices.cs:51](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellChoices.cs#L51) — `Jondo.Unity.Server.Managers.SpellChoices.LoadFrom(long)` — `FROM CharacterSpellBar`
- WRITE — [Jondo.Unity.Server/Database/Migrations/WeaponOnSpellBarMigration.cs:49](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/WeaponOnSpellBarMigration.cs#L49) — `Jondo.Unity.Server.Database.Migrations.WeaponOnSpellBarMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection)` — `INSERT INTO CharacterSpellBar`
- WRITE — [Jondo.Unity.Server/Managers/SpellChoices.cs:104](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellChoices.cs#L104) — `Jondo.Unity.Server.Managers.SpellChoices.PutInBar(int, int)` — `INSERT INTO CharacterSpellBar`
- WRITE — [Jondo.Unity.Server/Managers/SpellChoices.cs:113](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellChoices.cs#L113) — `Jondo.Unity.Server.Managers.SpellChoices.RemoveFromBar(int)` — `DELETE FROM CharacterSpellBar`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:513](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L513) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS CharacterSpellBar`
- READ — [Jondo.Unity.Server.Tests/WeaponOnSpellBarMigrationTests.cs:40](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/WeaponOnSpellBarMigrationTests.cs#L40) — `Jondo.Unity.Server.Tests.WeaponOnSpellBarMigrationTests.A_bar_that_already_has_the_weapon_is_left_alone_and_the_second_run_does_nothing()` (test source; not executed) — `FROM CharacterSpellBar`
- DDL — [Jondo.Unity.Server.Tests/WeaponOnSpellBarMigrationTests.cs:48](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/WeaponOnSpellBarMigrationTests.cs#L48) — `Jondo.Unity.Server.Tests.WeaponOnSpellBarMigrationTests.Open()` (test source; not executed) — `CREATE TABLE CharacterSpellBar`
- WRITE — [Jondo.Unity.Server.Tests/WeaponOnSpellBarMigrationTests.cs:57](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/WeaponOnSpellBarMigrationTests.cs#L57) — `Jondo.Unity.Server.Tests.WeaponOnSpellBarMigrationTests.Put(Microsoft.Data.Sqlite.SqliteConnection, long, int, int)` (test source; not executed) — `INSERT INTO CharacterSpellBar`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterSpellBar");
SELECT COUNT(*) FROM "CharacterSpellBar";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
