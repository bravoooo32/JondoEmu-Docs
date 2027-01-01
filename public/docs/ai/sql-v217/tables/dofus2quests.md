# Dofus2Quests — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2quests.json) | [all static SQL references](../references/dofus2quests.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2Quests.cs:329](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Quests.cs#L329) — `Jondo.Unity.Server.Dofus2.Dofus2Quests.Connect()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| QuestId | INTEGER | yes | 2 | — |
| StepId | INTEGER | yes | — | — |
| Done | TEXT | yes | — | '' |
| Finished | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Dofus2Quests_1 (CharacterId, QuestId) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:76](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L76) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| QuestId | INTEGER | yes | 2 | — |
| StepId | INTEGER | yes | — | — |
| Done | TEXT | yes | — | '' |
| Finished | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Dofus2Quests_1 (CharacterId, QuestId) UNIQUE

## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Quests.cs:340](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Quests.cs#L340) — `Jondo.Unity.Server.Dofus2.Dofus2Quests.Load()` — `FROM Dofus2Quests`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Quests.cs:369](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Quests.cs#L369) — `Jondo.Unity.Server.Dofus2.Dofus2Quests.Undo(long, int)` — `DELETE FROM Dofus2Quests`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Quests.cs:379](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Quests.cs#L379) — `Jondo.Unity.Server.Dofus2.Dofus2Quests.Store(long, int, Jondo.Unity.Server.Dofus2.Dofus2Quests.Progress)` — `INSERT INTO Dofus2Quests`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2Quests.cs:329](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Quests.cs#L329) — `Jondo.Unity.Server.Dofus2.Dofus2Quests.Connect()` — `CREATE TABLE IF NOT EXISTS Dofus2Quests`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2EstateSeat.cs:147](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2EstateSeat.cs#L147) — `Jondo.Unity.Tests.Dofus2.EstateSeat.Forget(long)` (test source; not executed) — `DELETE FROM Dofus2Quests`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:76](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L76) (test source; not executed) — `CREATE TABLE Dofus2Quests`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:125](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L125) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.World(string, string, int)` (test source; not executed) — `INSERT INTO Dofus2Quests`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Quests");
SELECT COUNT(*) FROM "Dofus2Quests";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
