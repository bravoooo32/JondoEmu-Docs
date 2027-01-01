# HouseChestCodesByCopy — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./housechestcodesbycopy.json) | [all static SQL references](../references/housechestcodesbycopy.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/HouseStore.cs:236](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L236) — `Jondo.Unity.Server.Managers.HouseStore.EnsureTables()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| MapId | INTEGER | yes | 1 | — |
| ElementId | INTEGER | yes | 2 | — |
| Instance | INTEGER | yes | 3 | 1 |
| ChestElementId | INTEGER | yes | 4 | — |
| Code | TEXT | yes | — | '' |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_HouseChestCodesByCopy_1 (MapId, ElementId, Instance, ChestElementId) UNIQUE

## Static SQL read/write/migration candidates (3)
- WRITE — [Jondo.Unity.Server/Managers/HouseStore.cs:243](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L243) — `Jondo.Unity.Server.Managers.HouseStore.EnsureTables()` — `INSERT INTO HouseChestCodesByCopy`
- DDL — [Jondo.Unity.Server/Managers/HouseStore.cs:236](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L236) — `Jondo.Unity.Server.Managers.HouseStore.EnsureTables()` — `CREATE TABLE HouseChestCodesByCopy`
- DDL — [Jondo.Unity.Server/Managers/HouseStore.cs:246](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HouseStore.cs#L246) — `Jondo.Unity.Server.Managers.HouseStore.EnsureTables()` — `ALTER TABLE HouseChestCodesByCopy`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("HouseChestCodesByCopy");
SELECT COUNT(*) FROM "HouseChestCodesByCopy";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
