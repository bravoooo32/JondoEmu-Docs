# MapMobs — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./mapmobs.json) | [all static SQL references](../references/mapmobs.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| MapId | INTEGER | yes | — | — |
| MobId | INTEGER | yes | — | — |
| CellId | INTEGER | yes | — | — |
| MembersJson | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:670](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L670) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
### Test fixture
- CREATE — [Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs#L20) — `Jondo.Unity.Tests.World.SubareaGroupSeedTests.Only_a_subarea_without_a_single_group_is_given_some()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| MapId | INTEGER | no | — | — |
| MobId | INTEGER | no | — | — |
| CellId | INTEGER | no | — | — |
| MembersJson | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Verified lifecycle notes
- Startup counts MapMobs. If rows already exist, EnsureMobsSeeded only populates subareas with a roster but no group; it does not rebuild every existing group after a roster edit. [Source](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1163)
- PopulateMapMobs inserts MapId, MobId, CellId, MembersJson after resolving the map subarea and filtering its allowed roaming roster. Inspect the roster and existing groups separately. [Source](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1396)
- MapMob.Read loads seed definitions, skips NULL/invalid MembersJson, and orders them by map and mob ID. Runtime map groups are subsequently transformed and cached; the SQL table is not a trace of current live groups. [Source](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MapMob.cs#L16)

## Static SQL read/write/migration candidates (19)
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1167](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1167) — `Jondo.Unity.Server.DatabaseManager.EnsureMobsSeeded(Microsoft.Data.Sqlite.SqliteConnection, Jondo.Unity.Server.MapManager.CellPreload?)` — `FROM MapMobs`
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1305](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1305) — `Jondo.Unity.Server.DatabaseManager.SubareasWithoutGroups(Microsoft.Data.Sqlite.SqliteConnection)` — `JOIN MapMobs`
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1389](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1389) — `Jondo.Unity.Server.DatabaseManager.PopulateMapMobs(Microsoft.Data.Sqlite.SqliteConnection, System.Collections.Generic.IReadOnlySet<int>?)` — `FROM MapMobs`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1396](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1396) — `Jondo.Unity.Server.DatabaseManager.PopulateMapMobs(Microsoft.Data.Sqlite.SqliteConnection, System.Collections.Generic.IReadOnlySet<int>?)` — `INSERT INTO MapMobs`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:670](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L670) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS MapMobs`
- READ — [Jondo.Unity.Tests/Studio/MonsterGroupsPageTests.cs:25](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Studio/MonsterGroupsPageTests.cs#L25) — `Jondo.Unity.Tests.Studio.MonsterGroupsPageTests.Selecting_and_editing_groups_keeps_selection_without_replacing_its_source_during_selection()` (test source; not executed) — `FROM MapMobs`
- READ — [Jondo.Unity.Tests/Studio/MonsterGroupsPageTests.cs:73](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Studio/MonsterGroupsPageTests.cs#L73) — `Jondo.Unity.Tests.Studio.MonsterGroupsPageTests.Monster_search_lists_all_maps_and_opens_results_without_losing_the_search()` (test source; not executed) — `FROM MapMobs`
- READ — [Jondo.Unity.Tests/Studio/MonsterGroupsPageTests.cs:187](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Studio/MonsterGroupsPageTests.cs#L187) — `Jondo.Unity.Tests.Studio.MonsterGroupsPageTests.The_advanced_criterion_editor_forks_a_group_and_keeps_the_criterion_when_members_change()` (test source; not executed) — `FROM MapMobs`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("MapMobs");
SELECT COUNT(*) FROM "MapMobs";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.

### Targeted monster placement check
```sql
SELECT MapId, MobId, CellId, MembersJson FROM MapMobs WHERE MapId = :mapId;
SELECT m.MapId, m.SubAreaId, s.Monsters FROM MapSubareas m JOIN Subareas s ON s.Id = m.SubAreaId WHERE m.MapId = :mapId;
```
Compare seed groups to the roster, and then inspect runtime pool/caches. See [monster diagnosis](../../debug-v216/fr/diag-monster-spawn.md).
