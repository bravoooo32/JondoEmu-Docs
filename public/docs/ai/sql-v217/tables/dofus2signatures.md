# Dofus2Signatures — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2signatures.json) | [all static SQL references](../references/dofus2signatures.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2JobStore.cs:28](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2JobStore.cs#L28)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Name | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Dofus2Signatures_1 (Name) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:74](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L74) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Name | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Dofus2Signatures_1 (Name) UNIQUE

## Static SQL read/write/migration candidates (11)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2JobStore.cs:86](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2JobStore.cs#L86) — `Jondo.Unity.Server.Dofus2.Dofus2JobStore.SignatureOf(string)` — `FROM Dofus2Signatures`
- READ — [Jondo.Unity.Server/Dofus2/Dofus2JobStore.cs:95](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2JobStore.cs#L95) — `Jondo.Unity.Server.Dofus2.Dofus2JobStore.NameOf(int)` — `FROM Dofus2Signatures`
- READ — [Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs:380](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs#L380) — `Jondo.Unity.Server.Dofus2.Dofus2WorldMove.Joining.SignatureOf(int)` — `FROM Dofus2Signatures`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2JobStore.cs:85](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2JobStore.cs#L85) — `Jondo.Unity.Server.Dofus2.Dofus2JobStore.SignatureOf(string)` — `INSERT OR IGNORE INTO Dofus2Signatures`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs:383](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs#L383) — `Jondo.Unity.Server.Dofus2.Dofus2WorldMove.Joining.SignatureOf(int)` — `INSERT OR IGNORE INTO Dofus2Signatures`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2JobStore.cs:28](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2JobStore.cs#L28) — `CREATE TABLE IF NOT EXISTS Dofus2Signatures`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:74](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L74) (test source; not executed) — `CREATE TABLE Dofus2Signatures`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:116](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L116) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.World(string, string, int)` (test source; not executed) — `INSERT INTO Dofus2Signatures`
- READ — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:177](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L177) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.NothingHangs()` (test source; not executed) — `FROM Dofus2Signatures`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Signatures");
SELECT COUNT(*) FROM "Dofus2Signatures";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
