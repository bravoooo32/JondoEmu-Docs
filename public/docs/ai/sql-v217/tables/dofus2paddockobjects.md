# Dofus2PaddockObjects — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2paddockobjects.json) | [all static SQL references](../references/dofus2paddockobjects.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs:161](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs#L161)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| MapId | INTEGER | yes | 1 | — |
| Cell | INTEGER | yes | 2 | — |
| Gid | INTEGER | yes | — | — |
| Durability | INTEGER | yes | — | — |
| DurabilityMax | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Dofus2PaddockObjects_1 (MapId, Cell) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2PaddockStore.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2PaddockStore.cs#L70) — `Jondo.Unity.Server.Dofus2.Dofus2PaddockStore.ObjectsOn(long)` — `FROM Dofus2PaddockObjects`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2PaddockStore.cs:106](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2PaddockStore.cs#L106) — `Jondo.Unity.Server.Dofus2.Dofus2PaddockStore.Save(Jondo.Unity.Server.Dofus2.PaddockObject)` — `INSERT OR REPLACE INTO Dofus2PaddockObjects`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2PaddockStore.cs:111](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2PaddockStore.cs#L111) — `Jondo.Unity.Server.Dofus2.Dofus2PaddockStore.RemoveObject(long, int)` — `DELETE FROM Dofus2PaddockObjects`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs:161](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs#L161) — `CREATE TABLE IF NOT EXISTS Dofus2PaddockObjects`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2PaddockObjects");
SELECT COUNT(*) FROM "Dofus2PaddockObjects";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
