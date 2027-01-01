# Dofus2Paddocks — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2paddocks.json) | [all static SQL references](../references/dofus2paddocks.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs:160](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs#L160)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| MapId | INTEGER | no | 1 | — |
| GuildId | INTEGER | yes | — | — |
| Price | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2PaddockStore.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2PaddockStore.cs#L31) — `FROM Dofus2Paddocks`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2PaddockStore.cs:52](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2PaddockStore.cs#L52) — `Jondo.Unity.Server.Dofus2.Dofus2PaddockStore.Save(Jondo.Unity.Server.Dofus2.PaddockDeed)` — `INSERT INTO Dofus2Paddocks`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2PaddockStore.cs:60](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2PaddockStore.cs#L60) — `Jondo.Unity.Server.Dofus2.Dofus2PaddockStore.Remove(long)` — `DELETE FROM Dofus2Paddocks`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs:160](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs#L160) — `CREATE TABLE IF NOT EXISTS Dofus2Paddocks`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Paddocks");
SELECT COUNT(*) FROM "Dofus2Paddocks";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
