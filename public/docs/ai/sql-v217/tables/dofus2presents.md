# Dofus2Presents — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2presents.json) | [all static SQL references](../references/dofus2presents.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2Wraps.cs:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Wraps.cs#L27) — `Jondo.Unity.Server.Dofus2.Dofus2Wraps.Ready()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Content | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:75](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L75) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Content | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (10)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs:134](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs#L134) — `Jondo.Unity.Server.Dofus2.Dofus2WorldMove.Sweep(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM Dofus2Presents`
- READ — [Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs:391](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs#L391) — `Jondo.Unity.Server.Dofus2.Dofus2WorldMove.Joining.ContentOf(int)` — `FROM Dofus2Presents`
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Wraps.cs:80](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Wraps.cs#L80) — `Jondo.Unity.Server.Dofus2.Dofus2Wraps.Open(Jondo.Unity.Server.Dofus2.Dofus2Player, Jondo.Unity.Server.Dofus2.Dofus2Item, int)` — `FROM Dofus2Presents`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Wraps.cs:54](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Wraps.cs#L54) — `Jondo.Unity.Server.Dofus2.Dofus2Wraps.Wrap(int, string, int, System.Collections.Generic.IEnumerable<(Jondo.Unity.Server.Dofus2.Dofus2Item Item, int Quantity)>)` — `INSERT INTO Dofus2Presents`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Wraps.cs:81](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Wraps.cs#L81) — `Jondo.Unity.Server.Dofus2.Dofus2Wraps.Open(Jondo.Unity.Server.Dofus2.Dofus2Player, Jondo.Unity.Server.Dofus2.Dofus2Item, int)` — `DELETE FROM Dofus2Presents`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2Wraps.cs:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Wraps.cs#L27) — `Jondo.Unity.Server.Dofus2.Dofus2Wraps.Ready()` — `CREATE TABLE IF NOT EXISTS Dofus2Presents`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:75](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L75) (test source; not executed) — `CREATE TABLE Dofus2Presents`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:117](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L117) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.World(string, string, int)` (test source; not executed) — `INSERT INTO Dofus2Presents`
- READ — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:176](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L176) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.NothingHangs()` (test source; not executed) — `FROM Dofus2Presents`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Presents");
SELECT COUNT(*) FROM "Dofus2Presents";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
