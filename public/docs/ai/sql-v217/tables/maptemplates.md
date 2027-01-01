# MapTemplates — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./maptemplates.json) | [all static SQL references](../references/maptemplates.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| SubAreaId | INTEGER | no | — | — |
| Data | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (6)
- READ — [Jondo.Unity.Server/Managers/MapManager.cs:249](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MapManager.cs#L249) — `Jondo.Unity.Server.MapManager.Load(Jondo.Unity.Server.MapManager.CellPreload?)` — `JOIN MapTemplates`
- READ — [Jondo.Unity.Server/Managers/MobSpawnManager.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L43) — `Jondo.Unity.Server.Managers.MobSpawnManager.LoadIncarnam(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM MapTemplates`
- READ — [Jondo.Unity.Server/Managers/MobSpawnManager.cs:114](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L114) — `Jondo.Unity.Server.Managers.MobSpawnManager.MapasSinMonstruos(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM MapTemplates`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("MapTemplates");
SELECT COUNT(*) FROM "MapTemplates";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
