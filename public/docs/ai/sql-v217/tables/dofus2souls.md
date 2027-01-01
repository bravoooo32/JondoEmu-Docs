# Dofus2Souls — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2souls.json) | [all static SQL references](../references/dofus2souls.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2Souls.cs:147](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Souls.cs#L147) — `Jondo.Unity.Server.Dofus2.Dofus2Souls.Connect()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Energy | INTEGER | yes | — | — |
| State | INTEGER | yes | — | — |
| LeftAt | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:78](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L78) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Energy | INTEGER | yes | — | — |
| State | INTEGER | yes | — | — |
| LeftAt | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (7)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Souls.cs:161](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Souls.cs#L161) — `Jondo.Unity.Server.Dofus2.Dofus2Souls.Read(long)` — `FROM Dofus2Souls`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Souls.cs:183](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Souls.cs#L183) — `Jondo.Unity.Server.Dofus2.Dofus2Souls.Store(long, Jondo.Unity.Server.Dofus2.Dofus2Souls.Soul)` — `INSERT OR REPLACE INTO Dofus2Souls`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2Souls.cs:147](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Souls.cs#L147) — `Jondo.Unity.Server.Dofus2.Dofus2Souls.Connect()` — `CREATE TABLE IF NOT EXISTS Dofus2Souls`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2EstateSeat.cs:159](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2EstateSeat.cs#L159) — `Jondo.Unity.Tests.Dofus2.EstateSeat.Dispose()` (test source; not executed) — `DELETE FROM Dofus2Souls`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:78](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L78) (test source; not executed) — `CREATE TABLE Dofus2Souls`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:126](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L126) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.World(string, string, int)` (test source; not executed) — `INSERT INTO Dofus2Souls`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Souls");
SELECT COUNT(*) FROM "Dofus2Souls";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
