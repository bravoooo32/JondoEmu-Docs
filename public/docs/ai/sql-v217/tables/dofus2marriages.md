# Dofus2Marriages — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2marriages.json) | [all static SQL references](../references/dofus2marriages.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2MarriageStore.cs:15](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2MarriageStore.cs#L15) — `Jondo.Unity.Server.Dofus2.Dofus2MarriageStore.All()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| SpouseId | INTEGER | yes | — | — |
| AccountId | INTEGER | yes | — | — |
| Name | TEXT | yes | — | — |
| Level | INTEGER | yes | — | — |
| Breed | INTEGER | yes | — | — |
| Sex | INTEGER | yes | — | — |
| LastSeen | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:93](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L93) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| SpouseId | INTEGER | yes | — | — |
| AccountId | INTEGER | yes | — | — |
| Name | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2MarriageStore.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2MarriageStore.cs#L19) — `Jondo.Unity.Server.Dofus2.Dofus2MarriageStore.All()` — `FROM Dofus2Marriages`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2MarriageStore.cs:50](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2MarriageStore.cs#L50) — `Jondo.Unity.Server.Dofus2.Dofus2MarriageStore.Write(Jondo.Unity.Server.Dofus2.Dofus2Player, long, System.DateTime)` — `INSERT OR REPLACE INTO Dofus2Marriages`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2MarriageStore.cs:62](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2MarriageStore.cs#L62) — `Jondo.Unity.Server.Dofus2.Dofus2MarriageStore.End(long)` — `DELETE FROM Dofus2Marriages`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2MarriageStore.cs:15](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2MarriageStore.cs#L15) — `Jondo.Unity.Server.Dofus2.Dofus2MarriageStore.All()` — `CREATE TABLE IF NOT EXISTS Dofus2Marriages`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:93](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L93) (test source; not executed) — `CREATE TABLE Dofus2Marriages`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:138](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L138) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.World(string, string, int)` (test source; not executed) — `INSERT INTO Dofus2Marriages`
- READ — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:156](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L156) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.NothingHangs()` (test source; not executed) — `FROM Dofus2Marriages`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Marriages");
SELECT COUNT(*) FROM "Dofus2Marriages";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
