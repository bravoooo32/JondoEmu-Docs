# Prisms — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./prisms.json) | [all static SQL references](../references/prisms.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/PrismStore.cs:72](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/PrismStore.cs#L72) — `Jondo.Unity.Server.Managers.PrismStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| AllianceId | INTEGER | yes | — | — |
| SubAreaId | INTEGER | yes | — | — |
| MapId | INTEGER | yes | — | — |
| CellId | INTEGER | yes | — | 0 |
| Direction | INTEGER | yes | — | 1 |
| PlacedUtcMs | INTEGER | yes | — | 0 |
| State | INTEGER | yes | — | 0 |
| NextChangeUtcMs | INTEGER | yes | — | 0 |
| CrystalsUsed | INTEGER | yes | — | 0 |
| CrystalGid | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/World/ConquestTests.cs:550](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/ConquestTests.cs#L550) — `Jondo.Unity.Tests.World.ConquestTests.The_state_is_kept_and_an_old_table_gets_it()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| AllianceId | INTEGER | yes | — | — |
| SubAreaId | INTEGER | yes | — | — |
| MapId | INTEGER | yes | — | — |
| CellId | INTEGER | yes | — | 0 |
| Direction | INTEGER | yes | — | 1 |
| PlacedUtcMs | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (11)
- READ — [Jondo.Unity.Server/Managers/PrismStore.cs:175](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/PrismStore.cs#L175) — `Jondo.Unity.Server.Managers.PrismStore.BySubArea.get` — `FROM Prisms`
- WRITE — [Jondo.Unity.Server/Managers/PrismStore.cs:210](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/PrismStore.cs#L210) — `Jondo.Unity.Server.Managers.PrismStore.Place(long, int, long, int, int, int, long)` — `INSERT INTO Prisms`
- WRITE — [Jondo.Unity.Server/Managers/PrismStore.cs:253](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/PrismStore.cs#L253) — `Jondo.Unity.Server.Managers.PrismStore.SetState(Jondo.Unity.Server.Managers.PrismStore.Prism, int, long)` — `UPDATE Prisms`
- WRITE — [Jondo.Unity.Server/Managers/PrismStore.cs:268](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/PrismStore.cs#L268) — `Jondo.Unity.Server.Managers.PrismStore.SetCrystal(Jondo.Unity.Server.Managers.PrismStore.Prism, int, int)` — `UPDATE Prisms`
- DDL — [Jondo.Unity.Server/Managers/PrismStore.cs:72](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/PrismStore.cs#L72) — `Jondo.Unity.Server.Managers.PrismStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS Prisms`
- DDL — [Jondo.Unity.Server/Managers/PrismStore.cs:98](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/PrismStore.cs#L98) — `Jondo.Unity.Server.Managers.PrismStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `ALTER TABLE Prisms`
- MIGRATION — [Jondo.Unity.Server/Managers/PrismStore.cs:98](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/PrismStore.cs#L98) — `Jondo.Unity.Server.Managers.PrismStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `ADD COLUMN {column} INTEGER NOT NULL DEFAULT 0`
- INDEX — [Jondo.Unity.Server/Managers/PrismStore.cs:85](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/PrismStore.cs#L85) — `Jondo.Unity.Server.Managers.PrismStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE UNIQUE INDEX IF NOT EXISTS IdxPrismsSubArea ON Prisms (SubAreaId)`
- DDL — [Jondo.Unity.Tests/World/ConquestTests.cs:550](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/ConquestTests.cs#L550) — `Jondo.Unity.Tests.World.ConquestTests.The_state_is_kept_and_an_old_table_gets_it()` (test source; not executed) — `CREATE TABLE Prisms`
- WRITE — [Jondo.Unity.Tests/World/ConquestTests.cs:553](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/ConquestTests.cs#L553) — `Jondo.Unity.Tests.World.ConquestTests.The_state_is_kept_and_an_old_table_gets_it()` (test source; not executed) — `INSERT INTO Prisms`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Prisms");
SELECT COUNT(*) FROM "Prisms";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
