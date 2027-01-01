# BreakingCoefficients — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./breakingcoefficients.json) | [all static SQL references](../references/breakingcoefficients.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Breaking.cs:208](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Breaking.cs#L208) — `Jondo.Unity.Server.Managers.Breaking.Open()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Template | INTEGER | no | 1 | — |
| Coefficient | REAL | yes | — | — |
| UpdatedAt | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Managers/Breaking.cs:166](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Breaking.cs#L166) — `Jondo.Unity.Server.Managers.Breaking.Read(int)` — `FROM BreakingCoefficients`
- WRITE — [Jondo.Unity.Server/Managers/Breaking.cs:226](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Breaking.cs#L226) — `Jondo.Unity.Server.Managers.Breaking.Erase(int)` — `DELETE FROM BreakingCoefficients`
- DDL — [Jondo.Unity.Server/Managers/Breaking.cs:208](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Breaking.cs#L208) — `Jondo.Unity.Server.Managers.Breaking.Open()` — `CREATE TABLE IF NOT EXISTS BreakingCoefficients`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("BreakingCoefficients");
SELECT COUNT(*) FROM "BreakingCoefficients";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
