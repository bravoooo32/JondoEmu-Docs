# Dofus2Notices — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2notices.json) | [all static SQL references](../references/dofus2notices.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2Notices.cs:47](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Notices.cs#L47) — `Jondo.Unity.Server.Dofus2.Dofus2Notices.Connect()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Flags | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Notices.cs:58](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Notices.cs#L58) — `Jondo.Unity.Server.Dofus2.Dofus2Notices.Read(long)` — `FROM Dofus2Notices`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Notices.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Notices.cs#L70) — `Jondo.Unity.Server.Dofus2.Dofus2Notices.Write(long, System.Collections.Generic.List<int>)` — `INSERT INTO Dofus2Notices`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2Notices.cs:47](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Notices.cs#L47) — `Jondo.Unity.Server.Dofus2.Dofus2Notices.Connect()` — `CREATE TABLE IF NOT EXISTS Dofus2Notices`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Notices");
SELECT COUNT(*) FROM "Dofus2Notices";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
