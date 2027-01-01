# WakfuFurniture — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfufurniture.json) | [all static SQL references](../references/wakfufurniture.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Homes/Furniture.cs:46](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Homes/Furniture.cs#L46) — `Jondo.Wakfu.Server.Homes.SqliteFurniture.SqliteFurniture(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| World | INTEGER | yes | 1 | — |
| Copy | INTEGER | yes | 2 | — |
| Data | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuFurniture_1 (World, Copy) UNIQUE

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Wakfu.Server/Homes/Furniture.cs:54](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Homes/Furniture.cs#L54) — `Jondo.Wakfu.Server.Homes.SqliteFurniture.Of(long, long)` — `FROM WakfuFurniture`
- WRITE — [Jondo.Wakfu.Server/Homes/Furniture.cs:64](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Homes/Furniture.cs#L64) — `Jondo.Wakfu.Server.Homes.SqliteFurniture.Save(long, long, System.Collections.Generic.IReadOnlyList<Jondo.Wakfu.Server.Homes.PlacedFurniture>)` — `INSERT OR REPLACE INTO WakfuFurniture`
- DDL — [Jondo.Wakfu.Server/Homes/Furniture.cs:46](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Homes/Furniture.cs#L46) — `Jondo.Wakfu.Server.Homes.SqliteFurniture.SqliteFurniture(string)` — `CREATE TABLE IF NOT EXISTS WakfuFurniture`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuFurniture");
SELECT COUNT(*) FROM "WakfuFurniture";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
