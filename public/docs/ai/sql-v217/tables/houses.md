# Houses — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./houses.json) | [all static SQL references](../references/houses.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| MapId | INTEGER | yes | 1 | — |
| ElementId | INTEGER | yes | 2 | — |
| AccountId | INTEGER | yes | — | 0 |
| Price | INTEGER | yes | — | 0 |
| AccessCode | TEXT | yes | — | '' |

Foreign keys: none in this schema

Indexes: HousesByAccount (AccountId); sqlite_autoindex_Houses_1 (MapId, ElementId) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/HouseStore.cs:184](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L184) — `Jondo.Unity.Server.Managers.HouseStore.EnsureTables()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| MapId | INTEGER | yes | 1 | — |
| ElementId | INTEGER | yes | 2 | — |
| Instance | INTEGER | yes | 3 | 1 |
| AccountId | INTEGER | yes | — | 0 |
| Price | INTEGER | yes | — | 0 |
| AccessCode | TEXT | yes | — | '' |
| GuildId | INTEGER | yes | — | 0 |
| GuildRights | INTEGER | yes | — | 0 |
| StreetMapId | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Houses_1 (MapId, ElementId, Instance) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Tests/World/GuildTests.cs:405](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildTests.cs#L405) — `Jondo.Unity.Tests.World.GuildTests.A_dissolved_guild_takes_what_is_its_and_nothing_else()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| MapId | INTEGER | no | — | — |
| AccountId | INTEGER | no | — | — |
| GuildId | INTEGER | no | — | — |
| GuildRights | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (37)
- READ — [Jondo.Unity.Server/Managers/HouseStore.cs:229](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L229) — `Jondo.Unity.Server.Managers.HouseStore.EnsureTables()` — `FROM Houses`
- READ — [Jondo.Unity.Server/Managers/HouseStore.cs:299](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L299) — `Jondo.Unity.Server.Managers.HouseStore.MoveToTheirDoors()` — `FROM Houses`
- READ — [Jondo.Unity.Server/Managers/HouseStore.cs:347](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L347) — `Jondo.Unity.Server.Managers.HouseStore.OwnedCount()` — `FROM Houses`
- WRITE — [Jondo.Unity.Server/Managers/GuildStore.cs:1443](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1443) — `Jondo.Unity.Server.Managers.GuildStore.Dissolve(long)` — `UPDATE Houses`
- WRITE — [Jondo.Unity.Server/Managers/HouseStore.cs:312](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L312) — `Jondo.Unity.Server.Managers.HouseStore.MoveToTheirDoors()` — `UPDATE OR IGNORE Houses`
- WRITE — [Jondo.Unity.Server/Managers/HouseStore.cs:314](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L314) — `Jondo.Unity.Server.Managers.HouseStore.MoveToTheirDoors()` — `DELETE FROM Houses`
- DDL — [Jondo.Unity.Server/Managers/HouseStore.cs:184](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L184) — `Jondo.Unity.Server.Managers.HouseStore.EnsureTables()` — `CREATE TABLE IF NOT EXISTS Houses`
- DDL — [Jondo.Unity.Server/Managers/HouseStore.cs:211](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L211) — `Jondo.Unity.Server.Managers.HouseStore.EnsureTables()` — `ALTER TABLE Houses`
- DDL — [Jondo.Unity.Server/Managers/HouseStore.cs:230](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L230) — `Jondo.Unity.Server.Managers.HouseStore.EnsureTables()` — `DROP TABLE Houses`
- MIGRATION — [Jondo.Unity.Server/Managers/HouseStore.cs:211](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L211) — `Jondo.Unity.Server.Managers.HouseStore.EnsureTables()` — `ADD COLUMN {column} INTEGER NOT NULL DEFAULT 0`
- INDEX — [Jondo.Unity.Server/Managers/HouseStore.cs:251](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L251) — `Jondo.Unity.Server.Managers.HouseStore.EnsureTables()` — `CREATE INDEX IF NOT EXISTS HousesByAccount ON Houses (AccountId)`
- DDL — [Jondo.Unity.Tests/World/GuildTests.cs:405](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildTests.cs#L405) — `Jondo.Unity.Tests.World.GuildTests.A_dissolved_guild_takes_what_is_its_and_nothing_else()` (test source; not executed) — `CREATE TABLE Houses`
- WRITE — [Jondo.Unity.Tests/World/GuildTests.cs:406](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildTests.cs#L406) — `Jondo.Unity.Tests.World.GuildTests.A_dissolved_guild_takes_what_is_its_and_nothing_else()` (test source; not executed) — `INSERT INTO Houses`
- READ — [Jondo.Unity.Tests/World/GuildTests.cs:423](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildTests.cs#L423) — `Jondo.Unity.Tests.World.GuildTests.A_dissolved_guild_takes_what_is_its_and_nothing_else()` (test source; not executed) — `FROM Houses`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Houses");
SELECT COUNT(*) FROM "Houses";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
