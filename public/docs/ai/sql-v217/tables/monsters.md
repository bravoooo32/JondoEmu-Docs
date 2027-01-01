# Monsters — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./monsters.json) | [all static SQL references](../references/monsters.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| NameId | INTEGER | no | — | — |
| Look | TEXT | no | — | — |
| Grades | TEXT | no | — | — |
| Spells | TEXT | no | — | '[]' |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:652](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L652) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
### Test fixture
- CREATE — [Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs:17](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs#L17) — `Jondo.Unity.Tests.World.SubareaGroupSeedTests.Only_a_subarea_without_a_single_group_is_given_some()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | — | — |
| NameId | INTEGER | no | — | — |
| Look | TEXT | no | — | — |
| Grades | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Verified lifecycle notes
- PopulateMapMobs reads Id, NameId, Look and Grades to build the monster data dictionary. A template alone does not make it eligible: the subarea roster and roaming/boss filters still apply. [Source](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1314)

## Static SQL read/write/migration candidates (19)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Monsters.cs:126](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Monsters.cs#L126) — `Jondo.Unity.Server.Dofus2.Dofus2Monsters.ReadAgilities()` — `FROM Monsters`
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1198](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1198) — `Jondo.Unity.Server.DatabaseManager.EnsureMobsSeeded(Microsoft.Data.Sqlite.SqliteConnection, Jondo.Unity.Server.MapManager.CellPreload?)` — `FROM Monsters`
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1321](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1321) — `Jondo.Unity.Server.DatabaseManager.PopulateMapMobs(Microsoft.Data.Sqlite.SqliteConnection, System.Collections.Generic.IReadOnlySet<int>?)` — `FROM Monsters`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:778](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L778) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `DELETE FROM Monsters`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1213](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1213) — `Jondo.Unity.Server.DatabaseManager.EnsureMobsSeeded(Microsoft.Data.Sqlite.SqliteConnection, Jondo.Unity.Server.MapManager.CellPreload?)` — `INSERT OR REPLACE INTO Monsters`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:4475](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L4475) — `Jondo.Unity.Server.DatabaseManager.PopulateMonstersFromJSON(Microsoft.Data.Sqlite.SqliteConnection)` — `INSERT OR REPLACE INTO Monsters`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:652](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L652) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS Monsters`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:772](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L772) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `ALTER TABLE Monsters`
- MIGRATION — [Jondo.Unity.Server/Managers/DatabaseManager.cs:772](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L772) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `ADD Spells TEXT DEFAULT '[]'`
- READ — [Jondo.Unity.Tests/Combat/SourceScriptedFightsTests.cs:283](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/SourceScriptedFightsTests.cs#L283) — `Jondo.Unity.Tests.Combat.SourceScriptedFightsTests.GradesOf(int)` (test source; not executed) — `FROM Monsters`
- DDL — [Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs:17](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs#L17) — `Jondo.Unity.Tests.World.SubareaGroupSeedTests.Only_a_subarea_without_a_single_group_is_given_some()` (test source; not executed) — `CREATE TABLE Monsters`
- WRITE — [Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs:21](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs#L21) — `Jondo.Unity.Tests.World.SubareaGroupSeedTests.Only_a_subarea_without_a_single_group_is_given_some()` (test source; not executed) — `INSERT INTO Monsters`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Monsters");
SELECT COUNT(*) FROM "Monsters";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
