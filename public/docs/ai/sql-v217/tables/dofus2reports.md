# Dofus2Reports — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2reports.json) | [all static SQL references](../references/dofus2reports.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2Reports.cs:139](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Reports.cs#L139) — `Jondo.Unity.Server.Dofus2.Dofus2Reports.Connect()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| At | TEXT | yes | — | — |
| ReporterId | INTEGER | yes | — | — |
| ReportedId | INTEGER | yes | — | — |
| ReportedName | TEXT | yes | — | — |
| Line | TEXT | yes | — | — |
| Reason | INTEGER | yes | — | — |
| Channel | INTEGER | yes | — | -1 |
| Said | INTEGER | yes | — | 0 |
| ClosedBy | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (7)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Reports.cs:69](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Reports.cs#L69) — `Jondo.Unity.Server.Dofus2.Dofus2Reports.Store(Jondo.Unity.Server.Dofus2.Dofus2Player, long, string, string, uint, int, uint)` — `FROM Dofus2Reports`
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Reports.cs:110](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Reports.cs#L110) — `Jondo.Unity.Server.Dofus2.Dofus2Reports.Pending(int)` — `FROM Dofus2Reports`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Reports.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Reports.cs#L88) — `Jondo.Unity.Server.Dofus2.Dofus2Reports.Store(Jondo.Unity.Server.Dofus2.Dofus2Player, long, string, string, uint, int, uint)` — `INSERT INTO Dofus2Reports`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Reports.cs:129](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Reports.cs#L129) — `Jondo.Unity.Server.Dofus2.Dofus2Reports.Close(long, long)` — `UPDATE Dofus2Reports`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2Reports.cs:139](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Reports.cs#L139) — `Jondo.Unity.Server.Dofus2.Dofus2Reports.Connect()` — `CREATE TABLE IF NOT EXISTS Dofus2Reports`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2Reports.cs:151](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Reports.cs#L151) — `Jondo.Unity.Server.Dofus2.Dofus2Reports.Connect()` — `ALTER TABLE Dofus2Reports`
- MIGRATION — [Jondo.Unity.Server/Dofus2/Dofus2Reports.cs:151](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Reports.cs#L151) — `Jondo.Unity.Server.Dofus2.Dofus2Reports.Connect()` — `ADD COLUMN {column}`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Reports");
SELECT COUNT(*) FROM "Dofus2Reports";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
