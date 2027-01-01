# SkillModifiableItemTypes — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./skillmodifiableitemtypes.json) | [all static SQL references](../references/skillmodifiableitemtypes.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| SkillId | INTEGER | yes | 1 | — |
| ItemTypeId | INTEGER | yes | — | — |
| Position | INTEGER | yes | 2 | — |

Foreign keys: SkillId → Skills.Id (CASCADE)

Indexes: sqlite_autoindex_SkillModifiableItemTypes_1 (SkillId, Position) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1056](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1056) — `Jondo.Unity.Server.DatabaseManager.EnsureProfessionCatalogSchema(Microsoft.Data.Sqlite.SqliteConnection)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (1)
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1056](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1056) — `Jondo.Unity.Server.DatabaseManager.EnsureProfessionCatalogSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS SkillModifiableItemTypes`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("SkillModifiableItemTypes");
SELECT COUNT(*) FROM "SkillModifiableItemTypes";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
