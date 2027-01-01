# Dofus2Riders — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2riders.json) | [all static SQL references](../references/dofus2riders.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs:166](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs#L166)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Riding | INTEGER | yes | — | 0 |
| XpRatio | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2MountStore.cs:193](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2MountStore.cs#L193) — `Jondo.Unity.Server.Dofus2.Dofus2MountStore.RiderOf(long)` — `FROM Dofus2Riders`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2MountStore.cs:198](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2MountStore.cs#L198) — `Jondo.Unity.Server.Dofus2.Dofus2MountStore.Save(long, Jondo.Unity.Server.Dofus2.Dofus2Rider)` — `INSERT INTO Dofus2Riders`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs:166](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs#L166) — `CREATE TABLE IF NOT EXISTS Dofus2Riders`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2EstateSeat.cs:146](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2EstateSeat.cs#L146) — `Jondo.Unity.Tests.Dofus2.EstateSeat.Forget(long)` (test source; not executed) — `DELETE FROM Dofus2Riders`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Riders");
SELECT COUNT(*) FROM "Dofus2Riders";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
