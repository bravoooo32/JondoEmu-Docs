# Bans — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./bans.json) | [all static SQL references](../references/bans.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Sanctions.cs:56](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Sanctions.cs#L56) — `Jondo.Unity.Server.Managers.Sanctions.Initialize()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | no | 1 | — |
| Name | TEXT | yes | — | — |
| UntilMs | INTEGER | no | — | — |
| BannedBy | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/Sanctions.cs:66](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Sanctions.cs#L66) — `Jondo.Unity.Server.Managers.Sanctions.Initialize()` — `FROM Bans`
- WRITE — [Jondo.Unity.Server/Managers/Sanctions.cs:105](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Sanctions.cs#L105) — `Jondo.Unity.Server.Managers.Sanctions.Add(long, string, System.TimeSpan?, long)` — `INSERT INTO Bans`
- WRITE — [Jondo.Unity.Server/Managers/Sanctions.cs:139](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Sanctions.cs#L139) — `Jondo.Unity.Server.Managers.Sanctions.Lift(long)` — `DELETE FROM Bans`
- DDL — [Jondo.Unity.Server/Managers/Sanctions.cs:56](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Sanctions.cs#L56) — `Jondo.Unity.Server.Managers.Sanctions.Initialize()` — `CREATE TABLE IF NOT EXISTS Bans`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Bans");
SELECT COUNT(*) FROM "Bans";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
