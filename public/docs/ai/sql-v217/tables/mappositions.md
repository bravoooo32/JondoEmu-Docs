# MapPositions — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./mappositions.json) | [all static SQL references](../references/mappositions.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| MapId | INTEGER | no | 1 | — |
| PosX | INTEGER | no | — | — |
| PosY | INTEGER | no | — | — |
| SubAreaId | INTEGER | no | — | — |
| Outdoor | INTEGER | no | — | — |
| Name | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:592](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L592) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| MapId | INTEGER | no | 1 | — |
| PosX | INTEGER | yes | — | 0 |
| PosY | INTEGER | yes | — | 0 |
| SubAreaId | INTEGER | yes | — | 1 |
| Outdoor | INTEGER | yes | — | 1 |
| Name | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (15)
- READ — [Jondo.Unity.Server/Managers/DungeonManager.cs:478](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonManager.cs#L478) — `Jondo.Unity.Server.Managers.DungeonManager.OrderRooms()` — `FROM MapPositions`
- READ — [Jondo.Unity.Server/Managers/GuildRaidPassages.cs:160](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidPassages.cs#L160) — `Jondo.Unity.Server.Managers.GuildRaidPassages.PositionOf(long)` — `FROM MapPositions`
- READ — [Jondo.Unity.Server/Managers/GuildRaidStagings.cs:178](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidStagings.cs#L178) — `Jondo.Unity.Server.Managers.GuildRaidStagings.MapAt(System.Collections.Generic.IEnumerable<long>, int, int)` — `FROM MapPositions`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:592](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L592) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS MapPositions`
- READ — [Jondo.Unity.Tests/Combat/SourceScriptedFightsTests.cs:186](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/SourceScriptedFightsTests.cs#L186) — `Jondo.Unity.Tests.Combat.SourceScriptedFightsTests.SourceWorld()` (test source; not executed) — `FROM MapPositions`
- READ — [Jondo.Unity.Tests/Network/PartyFollowTests.cs:511](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Network/PartyFollowTests.cs#L511) — `Jondo.Unity.Tests.Network.PartyFollowTests.The_captured_positions_are_the_maps_of_the_world_database()` (test source; not executed) — `FROM MapPositions`
- READ — [Jondo.Unity.Tests/World/AbsentNpcPlacementTests.cs:28](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/AbsentNpcPlacementTests.cs#L28) — `Jondo.Unity.Tests.World.AbsentNpcPlacementTests.A_placement_whose_npc_or_map_this_world_lacks_is_left_out()` (test source; not executed) — `FROM MapPositions`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("MapPositions");
SELECT COUNT(*) FROM "MapPositions";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
