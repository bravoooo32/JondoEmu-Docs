# AllianceNuggetPots — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./alliancenuggetpots.json) | [all static SQL references](../references/alliancenuggetpots.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/AllianceNuggets.cs:218](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceNuggets.cs#L218) — `Jondo.Unity.Server.Managers.AllianceNuggets.EnsureTables()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AllianceId | INTEGER | no | 1 | — |
| Pot | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (5)
- READ — [Jondo.Unity.Server/Managers/AllianceNuggets.cs:100](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceNuggets.cs#L100) — `Jondo.Unity.Server.Managers.AllianceNuggets.TryTake(long, long)` — `FROM AllianceNuggetPots`
- READ — [Jondo.Unity.Server/Managers/AllianceNuggets.cs:172](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceNuggets.cs#L172) — `Jondo.Unity.Server.Managers.AllianceNuggets.LooseOf(long)` — `FROM AllianceNuggetPots`
- WRITE — [Jondo.Unity.Server/Managers/AllianceNuggets.cs:48](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceNuggets.cs#L48) — `Jondo.Unity.Server.Managers.AllianceNuggets.Add(long, long)` — `INSERT INTO AllianceNuggetPots`
- WRITE — [Jondo.Unity.Server/Managers/AllianceNuggets.cs:126](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceNuggets.cs#L126) — `Jondo.Unity.Server.Managers.AllianceNuggets.TryTake(long, long)` — `UPDATE AllianceNuggetPots`
- DDL — [Jondo.Unity.Server/Managers/AllianceNuggets.cs:218](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceNuggets.cs#L218) — `Jondo.Unity.Server.Managers.AllianceNuggets.EnsureTables()` — `CREATE TABLE IF NOT EXISTS AllianceNuggetPots`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AllianceNuggetPots");
SELECT COUNT(*) FROM "AllianceNuggetPots";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
