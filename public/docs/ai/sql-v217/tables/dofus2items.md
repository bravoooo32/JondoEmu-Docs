# Dofus2Items — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2items.json) | [all static SQL references](../references/dofus2items.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2Items.cs:185](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Items.cs#L185)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Uid | INTEGER | no | 1 | — |
| CharacterId | INTEGER | yes | — | — |
| Gid | INTEGER | yes | — | — |
| Quantity | INTEGER | yes | — | — |
| Position | INTEGER | yes | — | — |
| Effects | TEXT | yes | — | '' |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L70) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Uid | INTEGER | no | 1 | — |
| CharacterId | INTEGER | yes | — | — |
| Gid | INTEGER | yes | — | — |
| Quantity | INTEGER | yes | — | — |
| Position | INTEGER | yes | — | — |
| Effects | TEXT | yes | — | '' |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (29)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Items.cs:198](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Items.cs#L198) — `Jondo.Unity.Server.Dofus2.Dofus2Items.Load(long)` — `FROM Dofus2Items`
- READ — [Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs:145](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs#L145) — `Jondo.Unity.Server.Dofus2.Dofus2WorldMove.Sweep(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM Dofus2Items`
- READ — [Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs:148](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs#L148) — `Holder(int, long)` — `FROM Dofus2Items`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Items.cs:228](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Items.cs#L228) — `Jondo.Unity.Server.Dofus2.Dofus2Items.Insert(long, int, int, int, System.Collections.Generic.List<(int, int)>)` — `INSERT INTO Dofus2Items`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Items.cs:273](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Items.cs#L273) — `Jondo.Unity.Server.Dofus2.Dofus2Items.Update(Jondo.Unity.Server.Dofus2.Dofus2Item)` — `UPDATE Dofus2Items`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Items.cs:274](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Items.cs#L274) — `Jondo.Unity.Server.Dofus2.Dofus2Items.Update(Jondo.Unity.Server.Dofus2.Dofus2Item)` — `DELETE FROM Dofus2Items`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2Items.cs:185](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Items.cs#L185) — `CREATE TABLE IF NOT EXISTS Dofus2Items`
- INDEX — [Jondo.Unity.Server/Dofus2/Dofus2Items.cs:188](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Items.cs#L188) — `CREATE INDEX IF NOT EXISTS Dofus2ItemsByCharacter ON Dofus2Items (CharacterId)`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs:164](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs#L164) — `Jondo.Unity.Tests.Dofus2.Dofus2CommerceTests.Dispose()` (test source; not executed) — `DELETE FROM Dofus2Items`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L70) (test source; not executed) — `CREATE TABLE Dofus2Items`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:118](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L118) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.World(string, string, int)` (test source; not executed) — `INSERT INTO Dofus2Items`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Items");
SELECT COUNT(*) FROM "Dofus2Items";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
