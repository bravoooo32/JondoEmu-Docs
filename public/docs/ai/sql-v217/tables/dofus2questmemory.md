# Dofus2QuestMemory — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2questmemory.json) | [all static SQL references](../references/dofus2questmemory.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2QuestMemory.cs:117](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2QuestMemory.cs#L117) — `Jondo.Unity.Server.Dofus2.Dofus2QuestMemory.Connect()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| Kind | TEXT | yes | 2 | — |
| Key | INTEGER | yes | 3 | — |
| Count | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Dofus2QuestMemory_1 (CharacterId, Kind, Key) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2QuestMemory.cs:93](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2QuestMemory.cs#L93) — `Jondo.Unity.Server.Dofus2.Dofus2QuestMemory.Load(long)` — `FROM Dofus2QuestMemory`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2QuestMemory.cs:65](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2QuestMemory.cs#L65) — `Jondo.Unity.Server.Dofus2.Dofus2QuestMemory.Forget(Jondo.Unity.Server.Dofus2.Dofus2Player, int)` — `DELETE FROM Dofus2QuestMemory`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2QuestMemory.cs:82](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2QuestMemory.cs#L82) — `Jondo.Unity.Server.Dofus2.Dofus2QuestMemory.Set(Jondo.Unity.Server.Dofus2.Dofus2Player, string, long, int)` — `INSERT INTO Dofus2QuestMemory`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2QuestMemory.cs:117](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2QuestMemory.cs#L117) — `Jondo.Unity.Server.Dofus2.Dofus2QuestMemory.Connect()` — `CREATE TABLE IF NOT EXISTS Dofus2QuestMemory`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2QuestMemory");
SELECT COUNT(*) FROM "Dofus2QuestMemory";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
