# Dofus2Characters — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2characters.json) | [all static SQL references](../references/dofus2characters.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2Ids.cs:25](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Ids.cs#L25) — `Jondo.Unity.Server.Dofus2.Dofus2Ids.Open()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| WireId | INTEGER | no | 1 | — |
| CharacterId | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Dofus2Characters_1 (CharacterId) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:69](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L69) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| WireId | INTEGER | no | 1 | — |
| CharacterId | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Dofus2Characters_1 (CharacterId) UNIQUE

## Static SQL read/write/migration candidates (9)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Ids.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Ids.cs#L42) — `Jondo.Unity.Server.Dofus2.Dofus2Ids.Of(long)` — `FROM Dofus2Characters`
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Ids.cs:60](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Ids.cs#L60) — `Jondo.Unity.Server.Dofus2.Dofus2Ids.CharacterOf(long)` — `FROM Dofus2Characters`
- READ — [Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs:238](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs#L238) — `Jondo.Unity.Server.Dofus2.Dofus2WorldMove.Joining.BringCharacters()` — `FROM Dofus2Characters`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Ids.cs:41](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Ids.cs#L41) — `Jondo.Unity.Server.Dofus2.Dofus2Ids.Of(long)` — `INSERT OR IGNORE INTO Dofus2Characters`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2Ids.cs:25](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Ids.cs#L25) — `Jondo.Unity.Server.Dofus2.Dofus2Ids.Open()` — `CREATE TABLE IF NOT EXISTS Dofus2Characters`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs:171](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs#L171) — `Jondo.Unity.Tests.Dofus2.Dofus2CommerceTests.Dispose()` (test source; not executed) — `DELETE FROM Dofus2Characters`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2EstateSeat.cs:161](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2EstateSeat.cs#L161) — `Jondo.Unity.Tests.Dofus2.EstateSeat.Dispose()` (test source; not executed) — `DELETE FROM Dofus2Characters`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:69](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L69) (test source; not executed) — `CREATE TABLE Dofus2Characters`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Characters");
SELECT COUNT(*) FROM "Dofus2Characters";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
