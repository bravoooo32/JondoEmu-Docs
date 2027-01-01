# Dofus2MarriageNotices — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2marriagenotices.json) | [all static SQL references](../references/dofus2marriagenotices.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2MarriageStore.cs:18](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2MarriageStore.cs#L18) — `Jondo.Unity.Server.Dofus2.Dofus2MarriageStore.All()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Name | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2MarriageStore.cs:82](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2MarriageStore.cs#L82) — `Jondo.Unity.Server.Dofus2.Dofus2MarriageStore.Notice(long)` — `FROM Dofus2MarriageNotices`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2MarriageStore.cs:72](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2MarriageStore.cs#L72) — `Jondo.Unity.Server.Dofus2.Dofus2MarriageStore.TellLater(long, string)` — `INSERT OR REPLACE INTO Dofus2MarriageNotices`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2MarriageStore.cs:83](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2MarriageStore.cs#L83) — `Jondo.Unity.Server.Dofus2.Dofus2MarriageStore.Notice(long)` — `DELETE FROM Dofus2MarriageNotices`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2MarriageStore.cs:18](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2MarriageStore.cs#L18) — `Jondo.Unity.Server.Dofus2.Dofus2MarriageStore.All()` — `CREATE TABLE IF NOT EXISTS Dofus2MarriageNotices`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2MarriageNotices");
SELECT COUNT(*) FROM "Dofus2MarriageNotices";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
