# HouseChestCodes — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./housechestcodes.json) | [all static SQL references](../references/housechestcodes.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| MapId | INTEGER | yes | 1 | — |
| ElementId | INTEGER | yes | 2 | — |
| ChestElementId | INTEGER | yes | 3 | — |
| Code | TEXT | yes | — | '' |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_HouseChestCodes_1 (MapId, ElementId, ChestElementId) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/HouseStore.cs:196](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L196) — `Jondo.Unity.Server.Managers.HouseStore.EnsureTables()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| MapId | INTEGER | yes | 1 | — |
| ElementId | INTEGER | yes | 2 | — |
| Instance | INTEGER | yes | 3 | 1 |
| ChestElementId | INTEGER | yes | 4 | — |
| Code | TEXT | yes | — | '' |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_HouseChestCodes_1 (MapId, ElementId, Instance, ChestElementId) UNIQUE

## Static SQL read/write/migration candidates (11)
- READ — [Jondo.Unity.Server/Managers/HouseStore.cs:244](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L244) — `Jondo.Unity.Server.Managers.HouseStore.EnsureTables()` — `FROM HouseChestCodes`
- READ — [Jondo.Unity.Server/Managers/HouseStore.cs:501](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L501) — `Jondo.Unity.Server.Managers.HouseStore.ChestCodeOf(long, int, int, int)` — `FROM HouseChestCodes`
- WRITE — [Jondo.Unity.Server/Managers/HouseStore.cs:315](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L315) — `Jondo.Unity.Server.Managers.HouseStore.MoveToTheirDoors()` — `UPDATE OR IGNORE HouseChestCodes`
- WRITE — [Jondo.Unity.Server/Managers/HouseStore.cs:316](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L316) — `Jondo.Unity.Server.Managers.HouseStore.MoveToTheirDoors()` — `DELETE FROM HouseChestCodes`
- WRITE — [Jondo.Unity.Server/Managers/HouseStore.cs:633](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L633) — `Jondo.Unity.Server.Managers.HouseStore.SetChestCodeAsync(long, int, int, int, long, string)` — `DELETE FROM HouseChestCodes`
- DDL — [Jondo.Unity.Server/Managers/HouseStore.cs:196](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L196) — `Jondo.Unity.Server.Managers.HouseStore.EnsureTables()` — `CREATE TABLE IF NOT EXISTS HouseChestCodes`
- DDL — [Jondo.Unity.Server/Managers/HouseStore.cs:245](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L245) — `Jondo.Unity.Server.Managers.HouseStore.EnsureTables()` — `DROP TABLE HouseChestCodes`
- WRITE — [Jondo.Unity.Tests/World/HouseStreetTests.cs:236](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/HouseStreetTests.cs#L236) — `Jondo.Unity.Tests.World.HouseStreetTests.A_house_saved_under_its_second_door_moves_and_keeps_its_street()` (test source; not executed) — `INSERT INTO HouseChestCodes`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("HouseChestCodes");
SELECT COUNT(*) FROM "HouseChestCodes";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
