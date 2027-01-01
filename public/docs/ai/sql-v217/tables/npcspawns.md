# NpcSpawns — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./npcspawns.json) | [all static SQL references](../references/npcspawns.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| MapId | INTEGER | yes | — | — |
| NpcId | INTEGER | yes | — | — |
| CellId | INTEGER | yes | — | — |
| Orientation | INTEGER | yes | — | — |
| BoneId | INTEGER | yes | — | — |
| Look | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:583](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L583) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Verified lifecycle notes
- Static SQL rows load into the in-memory map index; absorbed vendors are skipped; Vendors.PlacementOf may override cell and orientation. [Source](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L218)
- The manager also loads placements from content layers; rows are not limited to NpcSpawns. Authored placements may coexist with SQL rows; non-authored placements on maps already populated by SQL are skipped. [Source](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L351)
- Content placements are checked against NpcTemplates and MapPositions when the sets are available. [Source](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L373)
- Authored and official content paths: content/npcs/spawns.json and content/npcs/official.json; measured layer datos/npcs_reales.json. Check the content source before editing SQLite. [Source](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Content/NpcSpawnContent.cs#L104)
- A particular historical SQL row is deleted by startup initialization. Inspect startup migrations/seeding before editing a placement; restart/reload is required to rebuild the cached index. [Source](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L642)

## Static SQL read/write/migration candidates (5)
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:6775](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L6775) — `Jondo.Unity.Server.DatabaseManager.GetMapWithMostNpcSpawns()` — `FROM NpcSpawns`
- READ — [Jondo.Unity.Server/Managers/Npcs.cs:222](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L222) — `Jondo.Unity.Server.Managers.Npcs.Read(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM NpcSpawns`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:646](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L646) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `DELETE FROM NpcSpawns`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:583](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L583) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS NpcSpawns`
- READ — [Jondo.Unity.Tests/World/ContributorStatuesTests.cs:35](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/ContributorStatuesTests.cs#L35) — `Jondo.Unity.Tests.World.ContributorStatuesTests.Placed()` (test source; not executed) — `FROM NpcSpawns`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("NpcSpawns");
SELECT COUNT(*) FROM "NpcSpawns";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.

### Targeted NPC placement check
```sql
SELECT Id, MapId, NpcId, CellId, Orientation
FROM NpcSpawns WHERE NpcId = :npcId;
```
Bind the reported NPC ID. An absent row does not prove a missing NPC; placements from content are merged separately. See [NPC diagnosis](../../debug-v216/fr/diag-npc-visibility.md).
