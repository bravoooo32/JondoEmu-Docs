# Dofus2Prisms — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2prisms.json) | [all static SQL references](../references/dofus2prisms.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:140](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L140)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| ServerId | INTEGER | yes | 1 | — |
| SubArea | INTEGER | yes | 2 | — |
| MapId | INTEGER | yes | — | — |
| CellId | INTEGER | yes | — | — |
| Side | INTEGER | yes | — | — |
| PlacedAt | TEXT | yes | — | — |
| PlacedBy | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Dofus2Prisms_1 (ServerId, SubArea) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:184](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L184) — `Jondo.Unity.Server.Dofus2.Dofus2GuildStore.Load()` — `FROM Dofus2Prisms`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:363](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L363) — `Jondo.Unity.Server.Dofus2.Dofus2GuildStore.Place(Jondo.Unity.Server.Dofus2.Dofus2Prism)` — `INSERT INTO Dofus2Prisms`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:371](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L371) — `Jondo.Unity.Server.Dofus2.Dofus2GuildStore.Remove(Jondo.Unity.Server.Dofus2.Dofus2Prism)` — `DELETE FROM Dofus2Prisms`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:140](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L140) — `CREATE TABLE IF NOT EXISTS Dofus2Prisms`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Prisms");
SELECT COUNT(*) FROM "Dofus2Prisms";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
