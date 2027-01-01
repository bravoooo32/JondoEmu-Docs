# Dofus2Jobs — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2jobs.json) | [all static SQL references](../references/dofus2jobs.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2JobStore.cs:25](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2JobStore.cs#L25)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| JobId | INTEGER | yes | 2 | — |
| Experience | INTEGER | yes | — | 0 |
| Params | INTEGER | yes | — | 0 |
| MinSlots | INTEGER | yes | — | 1 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Dofus2Jobs_1 (CharacterId, JobId) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:73](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L73) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| JobId | INTEGER | yes | 2 | — |
| Experience | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Dofus2Jobs_1 (CharacterId, JobId) UNIQUE

## Static SQL read/write/migration candidates (7)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2JobStore.cs:46](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2JobStore.cs#L46) — `Jondo.Unity.Server.Dofus2.Dofus2JobStore.Load(long)` — `FROM Dofus2Jobs`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2JobStore.cs:64](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2JobStore.cs#L64) — `Jondo.Unity.Server.Dofus2.Dofus2JobStore.Save(long, Jondo.Unity.Server.Dofus2.Dofus2KnownJob)` — `INSERT INTO Dofus2Jobs`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2JobStore.cs:75](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2JobStore.cs#L75) — `Jondo.Unity.Server.Dofus2.Dofus2JobStore.Delete(long, int)` — `DELETE FROM Dofus2Jobs`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2JobStore.cs:25](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2JobStore.cs#L25) — `CREATE TABLE IF NOT EXISTS Dofus2Jobs`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:73](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L73) (test source; not executed) — `CREATE TABLE Dofus2Jobs`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:124](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L124) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.World(string, string, int)` (test source; not executed) — `INSERT INTO Dofus2Jobs`
- READ — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:238](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L238) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.The_players_of_a_second_world_join_those_of_the_first()` (test source; not executed) — `FROM Dofus2Jobs`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Jobs");
SELECT COUNT(*) FROM "Dofus2Jobs";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
