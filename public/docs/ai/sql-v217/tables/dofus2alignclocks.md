# Dofus2AlignClocks — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2alignclocks.json) | [all static SQL references](../references/dofus2alignclocks.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2AlignQuests.cs:123](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2AlignQuests.cs#L123) — `Jondo.Unity.Server.Dofus2.Dofus2AlignQuests.Connect()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| QuestId | INTEGER | yes | 2 | — |
| Since | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Dofus2AlignClocks_1 (CharacterId, QuestId) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2AlignQuests.cs:100](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2AlignQuests.cs#L100) — `Jondo.Unity.Server.Dofus2.Dofus2AlignQuests.ClocksOf(long)` — `FROM Dofus2AlignClocks`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2AlignQuests.cs:115](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2AlignQuests.cs#L115) — `Jondo.Unity.Server.Dofus2.Dofus2AlignQuests.Clock(long, int, System.DateTime?)` — `DELETE FROM Dofus2AlignClocks`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2AlignQuests.cs:116](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2AlignQuests.cs#L116) — `Jondo.Unity.Server.Dofus2.Dofus2AlignQuests.Clock(long, int, System.DateTime?)` — `INSERT OR REPLACE INTO Dofus2AlignClocks`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2AlignQuests.cs:123](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2AlignQuests.cs#L123) — `Jondo.Unity.Server.Dofus2.Dofus2AlignQuests.Connect()` — `CREATE TABLE IF NOT EXISTS Dofus2AlignClocks`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2AlignClocks");
SELECT COUNT(*) FROM "Dofus2AlignClocks";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
