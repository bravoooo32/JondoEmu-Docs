# PrismNuggets — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./prismnuggets.json) | [all static SQL references](../references/prismnuggets.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/AllianceNuggets.cs:221](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceNuggets.cs#L221) — `Jondo.Unity.Server.Managers.AllianceNuggets.EnsureTables()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| PrismId | INTEGER | no | 1 | — |
| AllianceId | INTEGER | yes | — | — |
| Nuggets | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (7)
- READ — [Jondo.Unity.Server/Managers/AllianceNuggets.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceNuggets.cs#L34) — `Jondo.Unity.Server.Managers.AllianceNuggets.PotOf(long)` — `FROM PrismNuggets`
- READ — [Jondo.Unity.Server/Managers/AllianceNuggets.cs:40](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceNuggets.cs#L40) — `Jondo.Unity.Server.Managers.AllianceNuggets.RetainedIn(long)` — `FROM PrismNuggets`
- READ — [Jondo.Unity.Server/Managers/AllianceNuggets.cs:102](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceNuggets.cs#L102) — `Jondo.Unity.Server.Managers.AllianceNuggets.TryTake(long, long)` — `FROM PrismNuggets`
- WRITE — [Jondo.Unity.Server/Managers/AllianceNuggets.cs:77](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceNuggets.cs#L77) — `Jondo.Unity.Server.Managers.AllianceNuggets.Collect(long, long, System.Collections.Generic.IReadOnlyCollection<(long PrismId, int Level)>)` — `INSERT INTO PrismNuggets`
- WRITE — [Jondo.Unity.Server/Managers/AllianceNuggets.cs:124](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceNuggets.cs#L124) — `Jondo.Unity.Server.Managers.AllianceNuggets.TryTake(long, long)` — `UPDATE PrismNuggets`
- WRITE — [Jondo.Unity.Server/Managers/AllianceNuggets.cs:146](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceNuggets.cs#L146) — `Jondo.Unity.Server.Managers.AllianceNuggets.TakeRetained(long)` — `DELETE FROM PrismNuggets`
- DDL — [Jondo.Unity.Server/Managers/AllianceNuggets.cs:221](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceNuggets.cs#L221) — `Jondo.Unity.Server.Managers.AllianceNuggets.EnsureTables()` — `CREATE TABLE IF NOT EXISTS PrismNuggets`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("PrismNuggets");
SELECT COUNT(*) FROM "PrismNuggets";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
