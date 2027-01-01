# MapScrolls — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./mapscrolls.json) | [all static SQL references](../references/mapscrolls.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| MapId | INTEGER | no | 1 | — |
| RightMapId | INTEGER | no | — | — |
| BottomMapId | INTEGER | no | — | — |
| LeftMapId | INTEGER | no | — | — |
| TopMapId | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:600](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L600) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| MapId | INTEGER | no | 1 | — |
| RightMapId | INTEGER | yes | — | 0 |
| BottomMapId | INTEGER | yes | — | 0 |
| LeftMapId | INTEGER | yes | — | 0 |
| TopMapId | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/DungeonManager.cs:467](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonManager.cs#L467) — `Jondo.Unity.Server.Managers.DungeonManager.OrderRooms()` — `FROM MapScrolls`
- READ — [Jondo.Unity.Server/Managers/GuildRaidSanctuary.cs:136](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidSanctuary.cs#L136) — `Jondo.Unity.Server.Managers.GuildRaidSanctuary.EdgesOf(long)` — `FROM MapScrolls`
- READ — [Jondo.Unity.Server/Managers/MapManager.cs:298](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MapManager.cs#L298) — `Jondo.Unity.Server.MapManager.Load(Jondo.Unity.Server.MapManager.CellPreload?)` — `FROM MapScrolls`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:600](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L600) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS MapScrolls`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("MapScrolls");
SELECT COUNT(*) FROM "MapScrolls";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
