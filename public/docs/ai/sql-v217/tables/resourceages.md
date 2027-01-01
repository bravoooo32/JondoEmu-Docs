# ResourceAges — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./resourceages.json) | [all static SQL references](../references/resourceages.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/ResourceAges.cs:92](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ResourceAges.cs#L92) — `Jondo.Unity.Server.Managers.ResourceAges.Open()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| MapId | INTEGER | yes | 1 | — |
| ElementId | INTEGER | yes | 2 | — |
| Since | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_ResourceAges_1 (MapId, ElementId) UNIQUE

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Managers/ResourceAges.cs:68](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ResourceAges.cs#L68) — `Jondo.Unity.Server.Managers.ResourceAges.Load()` — `FROM ResourceAges`
- WRITE — [Jondo.Unity.Server/Managers/ResourceAges.cs:101](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ResourceAges.cs#L101) — `Jondo.Unity.Server.Managers.ResourceAges.Write(Microsoft.Data.Sqlite.SqliteConnection, (long Map, int Element), System.DateTime)` — `INSERT INTO ResourceAges`
- DDL — [Jondo.Unity.Server/Managers/ResourceAges.cs:92](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ResourceAges.cs#L92) — `Jondo.Unity.Server.Managers.ResourceAges.Open()` — `CREATE TABLE IF NOT EXISTS ResourceAges`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("ResourceAges");
SELECT COUNT(*) FROM "ResourceAges";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
