# Dofus2Mounts — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2mounts.json) | [all static SQL references](../references/dofus2mounts.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs:163](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs#L163)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Model | INTEGER | yes | — | — |
| OwnerId | INTEGER | yes | — | — |
| Place | INTEGER | yes | — | — |
| Map | INTEGER | yes | — | 0 |
| Data | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:91](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L91) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Model | INTEGER | yes | — | — |
| OwnerId | INTEGER | yes | — | — |
| Place | INTEGER | yes | — | — |
| Map | INTEGER | yes | — | 0 |
| Data | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (19)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2MountStore.cs:124](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2MountStore.cs#L124) — `FROM Dofus2Mounts`
- READ — [Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs:130](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs#L130) — `Jondo.Unity.Server.Dofus2.Dofus2WorldMove.Sweep(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM Dofus2Mounts`
- READ — [Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs:142](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs#L142) — `Jondo.Unity.Server.Dofus2.Dofus2WorldMove.Sweep(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM Dofus2Mounts`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2MountStore.cs:153](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2MountStore.cs#L153) — `Jondo.Unity.Server.Dofus2.Dofus2MountStore.Create(int, long, Jondo.Unity.Server.Dofus2.MountPlace, Jondo.Unity.Server.Dofus2.MountSheet)` — `INSERT INTO Dofus2Mounts`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2MountStore.cs:173](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2MountStore.cs#L173) — `Jondo.Unity.Server.Dofus2.Dofus2MountStore.Save(Jondo.Unity.Server.Dofus2.Dofus2Mount)` — `UPDATE Dofus2Mounts`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2MountStore.cs:187](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2MountStore.cs#L187) — `Jondo.Unity.Server.Dofus2.Dofus2MountStore.Move(Jondo.Unity.Server.Dofus2.Dofus2Mount, Jondo.Unity.Server.Dofus2.MountPlace, long)` — `DELETE FROM Dofus2Mounts`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs:163](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs#L163) — `CREATE TABLE IF NOT EXISTS Dofus2Mounts`
- INDEX — [Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs:165](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs#L165) — `CREATE INDEX IF NOT EXISTS Dofus2MountsByOwner ON Dofus2Mounts (OwnerId)`
- READ — [Jondo.Unity.Tests/Dofus2/Dofus2EstatesFlowTests.cs:232](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2EstatesFlowTests.cs#L232) — `Kept()` (test source; not executed) — `FROM Dofus2Mounts`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:91](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L91) (test source; not executed) — `CREATE TABLE Dofus2Mounts`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:136](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L136) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.World(string, string, int)` (test source; not executed) — `INSERT INTO Dofus2Mounts`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Mounts");
SELECT COUNT(*) FROM "Dofus2Mounts";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
