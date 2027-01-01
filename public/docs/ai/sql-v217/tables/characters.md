# Characters — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./characters.json) | [all static SQL references](../references/characters.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| Name | TEXT | yes | — | — |
| Breed | INTEGER | yes | — | — |
| Sex | INTEGER | yes | — | — |
| Level | INTEGER | yes | — | 1 |
| MapId | INTEGER | yes | — | 154010884 |
| CellId | INTEGER | yes | — | 315 |
| RemainingPoints | INTEGER | yes | — | 0 |
| Vitality | INTEGER | yes | — | 0 |
| Wisdom | INTEGER | yes | — | 0 |
| Strength | INTEGER | yes | — | 0 |
| Intelligence | INTEGER | yes | — | 0 |
| Chance | INTEGER | yes | — | 0 |
| Agility | INTEGER | yes | — | 0 |
| Look | TEXT | yes | — | — |
| Orientation | INTEGER | yes | — | 1 |
| Kamas | INTEGER | no | — | 0 |
| Experience | INTEGER | yes | — | 0 |
| ServerId | INTEGER | yes | — | 290 |
| LastConnection | TEXT | no | — | — |
| HeadId | INTEGER | no | — | — |
| Size | INTEGER | yes | — | 100 |
| LastIp | TEXT | no | — | — |
| ScrolledVitality | INTEGER | yes | — | 100 |
| ScrolledWisdom | INTEGER | yes | — | 100 |
| ScrolledStrength | INTEGER | yes | — | 100 |
| ScrolledIntelligence | INTEGER | yes | — | 100 |
| ScrolledChance | INTEGER | yes | — | 100 |
| ScrolledAgility | INTEGER | yes | — | 100 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:100](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L100) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| Name | TEXT | yes | — | — |
| Breed | INTEGER | yes | — | — |
| Sex | INTEGER | yes | — | — |
| Level | INTEGER | yes | — | 1 |
| MapId | INTEGER | yes | — | 154010884 |
| CellId | INTEGER | yes | — | 315 |
| RemainingPoints | INTEGER | yes | — | 0 |
| Vitality | INTEGER | yes | — | 0 |
| Wisdom | INTEGER | yes | — | 0 |
| Strength | INTEGER | yes | — | 0 |
| Intelligence | INTEGER | yes | — | 0 |
| Chance | INTEGER | yes | — | 0 |
| Agility | INTEGER | yes | — | 0 |
| Color1 | INTEGER | no | — | — |
| Color2 | INTEGER | no | — | — |
| Color3 | INTEGER | no | — | — |
| Color4 | INTEGER | no | — | — |
| Color5 | INTEGER | no | — | — |
| Color6 | INTEGER | no | — | — |
| Orientation | INTEGER | yes | — | 1 |
| Kamas | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/CharacterColorsMigrationTests.cs:181](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/CharacterColorsMigrationTests.cs#L181) — `Jondo.Unity.Server.Tests.CharacterColorsMigrationTests.Fresh_schema_records_the_same_single_migration_without_modifying_colours()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Color1 | INTEGER | no | — | — |
| Color2 | INTEGER | no | — | — |
| Color3 | INTEGER | no | — | — |
| Color4 | INTEGER | no | — | — |
| Color5 | INTEGER | no | — | — |
| Color6 | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/CharacterColorsMigrationTests.cs:214](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/CharacterColorsMigrationTests.cs#L214) — `Jondo.Unity.Server.Tests.CharacterColorsMigrationTests.Incomplete_current_schema_is_not_recorded_as_completed()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Color1 | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

Additional variants: see [JSON](./characters.json).
## Static SQL read/write/migration candidates (280)
- READ — [Jondo.Unity.Server/Bots/SimulatedPlayer.Gear.cs:661](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Bots/SimulatedPlayer.Gear.cs#L661) — `Jondo.Unity.Server.Bots.SimulatedPlayer.ReferencePrice(int)` — `JOIN Characters`
- READ — [Jondo.Unity.Server/Database/Migrations/AccountJobsPerServerMigration.cs:51](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/AccountJobsPerServerMigration.cs#L51) — `Jondo.Unity.Server.Database.Migrations.AccountJobsPerServerMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection, int)` — `JOIN Characters`
- READ — [Jondo.Unity.Server/Database/Migrations/CharacterColorsMigration.cs:54](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/CharacterColorsMigration.cs#L54) — `Jondo.Unity.Server.Database.Migrations.CharacterColorsMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM Characters`
- WRITE — [Jondo.Unity.Server/Database/CharacterColorStorage.cs:25](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/CharacterColorStorage.cs#L25) — `Jondo.Unity.Server.Database.CharacterColorStorage.Save(Microsoft.Data.Sqlite.SqliteConnection, long, Jondo.Unity.Server.CharacterColors)` — `UPDATE Characters`
- WRITE — [Jondo.Unity.Server/Database/Migrations/20261112-character-colors.sql:41](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/20261112-character-colors.sql#L41) — `UPDATE Characters`
- WRITE — [Jondo.Unity.Server/Managers/BakExchangeStore.cs:356](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakExchangeStore.cs#L356) — `Jondo.Unity.Server.Managers.BakExchangeStore.DebitCharacterKamas(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, long, long, long)` — `UPDATE Characters`
- DDL — [Jondo.Unity.Server/Database/Migrations/20261112-character-colors.sql:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/20261112-character-colors.sql#L23) — `ALTER TABLE Characters`
- DDL — [Jondo.Unity.Server/Database/Migrations/20261112-character-colors.sql:26](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/20261112-character-colors.sql#L26) — `ALTER TABLE Characters`
- DDL — [Jondo.Unity.Server/Database/Migrations/20261112-character-colors.sql:29](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/20261112-character-colors.sql#L29) — `ALTER TABLE Characters`
- MIGRATION — [Jondo.Unity.Server/Database/Migrations/20261112-character-colors.sql:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/20261112-character-colors.sql#L23) — `ADD Color1 INTEGER`
- MIGRATION — [Jondo.Unity.Server/Database/Migrations/20261112-character-colors.sql:26](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/20261112-character-colors.sql#L26) — `ADD Color2 INTEGER`
- MIGRATION — [Jondo.Unity.Server/Database/Migrations/20261112-character-colors.sql:29](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/20261112-character-colors.sql#L29) — `ADD Color3 INTEGER`
- WRITE — [Jondo.Unity.Server.Tests/CharacterColorsMigrationTests.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/CharacterColorsMigrationTests.cs#L43) — `Jondo.Unity.Server.Tests.CharacterColorsMigrationTests.Migration_preserves_palettes_removes_the_blob_and_records_one_completion()` (test source; not executed) — `UPDATE Characters`
- WRITE — [Jondo.Unity.Server.Tests/CharacterColorsMigrationTests.cs:62](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/CharacterColorsMigrationTests.cs#L62) — `Jondo.Unity.Server.Tests.CharacterColorsMigrationTests.Historical_seed_palettes_survive_migration_and_restart(string)` (test source; not executed) — `UPDATE Characters`
- READ — [Jondo.Unity.Server.Tests/CharacterColorsMigrationTests.cs:95](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/CharacterColorsMigrationTests.cs#L95) — `Jondo.Unity.Server.Tests.CharacterColorsMigrationTests.Update_failure_rolls_back_all_six_columns_backfill_and_migration_marker()` (test source; not executed) — `FROM Characters`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Characters");
SELECT COUNT(*) FROM "Characters";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
