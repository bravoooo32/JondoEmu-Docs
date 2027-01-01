# Dofus2SavePoints — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2savepoints.json) | [all static SQL references](../references/dofus2savepoints.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2Interactives.cs:429](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Interactives.cs#L429) — `Jondo.Unity.Server.Dofus2.Dofus2Interactives.Connect()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| MapId | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Interactives.cs:440](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Interactives.cs#L440) — `Jondo.Unity.Server.Dofus2.Dofus2Interactives.LoadSavePoints()` — `FROM Dofus2SavePoints`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Interactives.cs:454](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Interactives.cs#L454) — `Jondo.Unity.Server.Dofus2.Dofus2Interactives.StoreSavePoint(long, long)` — `INSERT INTO Dofus2SavePoints`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2Interactives.cs:429](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Interactives.cs#L429) — `Jondo.Unity.Server.Dofus2.Dofus2Interactives.Connect()` — `CREATE TABLE IF NOT EXISTS Dofus2SavePoints`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2SavePoints");
SELECT COUNT(*) FROM "Dofus2SavePoints";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
