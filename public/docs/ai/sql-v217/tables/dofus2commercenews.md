# Dofus2CommerceNews — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2commercenews.json) | [all static SQL references](../references/dofus2commercenews.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs:229](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs#L229)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| CharacterId | INTEGER | yes | — | — |
| MsgId | INTEGER | yes | — | — |
| Parameters | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:86](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L86) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| CharacterId | INTEGER | yes | — | — |
| MsgId | INTEGER | yes | — | — |
| Parameters | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (9)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs:277](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs#L277) — `Jondo.Unity.Server.Dofus2.Dofus2CommerceStore.TakeNews(long, long)` — `FROM Dofus2CommerceNews`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs:268](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs#L268) — `Jondo.Unity.Server.Dofus2.Dofus2CommerceStore.PostNews(long, long, uint, params object[])` — `INSERT INTO Dofus2CommerceNews`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs:279](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs#L279) — `Jondo.Unity.Server.Dofus2.Dofus2CommerceStore.TakeNews(long, long)` — `DELETE FROM Dofus2CommerceNews`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs:229](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs#L229) — `CREATE TABLE IF NOT EXISTS Dofus2CommerceNews`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs:167](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs#L167) — `Jondo.Unity.Tests.Dofus2.Dofus2CommerceTests.Dispose()` (test source; not executed) — `DELETE FROM Dofus2CommerceNews`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:86](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L86) (test source; not executed) — `CREATE TABLE Dofus2CommerceNews`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:133](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L133) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.World(string, string, int)` (test source; not executed) — `INSERT INTO Dofus2CommerceNews`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2CommerceNews");
SELECT COUNT(*) FROM "Dofus2CommerceNews";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
