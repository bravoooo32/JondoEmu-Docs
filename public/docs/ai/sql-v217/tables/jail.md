# Jail — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./jail.json) | [all static SQL references](../references/jail.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Jail.cs:81](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Jail.cs#L81) — `Jondo.Unity.Server.Managers.Jail.Initialize()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Name | TEXT | yes | — | — |
| UntilMs | INTEGER | yes | — | — |
| ReturnMapId | INTEGER | yes | — | — |
| ReturnCellId | INTEGER | yes | — | — |
| JailedBy | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/Jail.cs:93](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Jail.cs#L93) — `Jondo.Unity.Server.Managers.Jail.Initialize()` — `FROM Jail`
- WRITE — [Jondo.Unity.Server/Managers/Jail.cs:393](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Jail.cs#L393) — `Jondo.Unity.Server.Managers.Jail.Save(Jondo.Unity.Server.Managers.Jail.Prisoner)` — `INSERT OR REPLACE INTO Jail`
- WRITE — [Jondo.Unity.Server/Managers/Jail.cs:417](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Jail.cs#L417) — `Jondo.Unity.Server.Managers.Jail.Forget(long)` — `DELETE FROM Jail`
- DDL — [Jondo.Unity.Server/Managers/Jail.cs:81](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Jail.cs#L81) — `Jondo.Unity.Server.Managers.Jail.Initialize()` — `CREATE TABLE IF NOT EXISTS Jail`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Jail");
SELECT COUNT(*) FROM "Jail";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
