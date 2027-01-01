# PrismPriorities36 — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./prismpriorities36.json) | [all static SQL references](../references/prismpriorities36.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/PrismStore.cs:152](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/PrismStore.cs#L152) — `Jondo.Unity.Server.Managers.PrismStore.Open()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| SubAreaId | INTEGER | no | 1 | — |
| AllianceId | INTEGER | yes | — | — |
| UntilUtcMs | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/PrismStore.cs:127](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/PrismStore.cs#L127) — `Jondo.Unity.Server.Managers.PrismStore.ReadPriority(int, long)` — `FROM PrismPriorities36`
- WRITE — [Jondo.Unity.Server/Managers/PrismStore.cs:115](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/PrismStore.cs#L115) — `Jondo.Unity.Server.Managers.PrismStore.SavePriority(int, long, long)` — `INSERT OR REPLACE INTO PrismPriorities36`
- WRITE — [Jondo.Unity.Server/Managers/PrismStore.cs:139](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/PrismStore.cs#L139) — `Jondo.Unity.Server.Managers.PrismStore.ConsumePriority(int)` — `DELETE FROM PrismPriorities36`
- DDL — [Jondo.Unity.Server/Managers/PrismStore.cs:152](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/PrismStore.cs#L152) — `Jondo.Unity.Server.Managers.PrismStore.Open()` — `CREATE TABLE IF NOT EXISTS PrismPriorities36`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("PrismPriorities36");
SELECT COUNT(*) FROM "PrismPriorities36";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
