# CharacterCrafterSettings — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./charactercraftersettings.json) | [all static SQL references](../references/charactercraftersettings.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| JobId | INTEGER | yes | 2 | — |
| MinLevel | INTEGER | yes | — | 1 |
| Free | INTEGER | yes | — | 1 |
| Listed | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterCrafterSettings_1 (CharacterId, JobId) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:391](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L391) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5513](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5513) — `Jondo.Unity.Server.DatabaseManager.LoadCrafterSettings(long)` — `FROM CharacterCrafterSettings`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5488](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5488) — `Jondo.Unity.Server.DatabaseManager.SaveCrafterSetting(long, int, Jondo.Unity.Server.Handlers.ArtisanHandler.Setting)` — `INSERT INTO CharacterCrafterSettings`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:391](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L391) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS CharacterCrafterSettings`
- WRITE — [Jondo.Unity.Tests/Economy/ProfessionStationFlowTests.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ProfessionStationFlowTests.cs#L63) — `Jondo.Unity.Tests.Economy.ProfessionStationFlowTests.Directory_toggle_and_settings_update_the_reader_and_persist_the_artisans_preferences()` (test source; not executed) — `DELETE FROM CharacterCrafterSettings`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterCrafterSettings");
SELECT COUNT(*) FROM "CharacterCrafterSettings";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
