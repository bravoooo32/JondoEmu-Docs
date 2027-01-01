# Recipes — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./recipes.json) | [all static SQL references](../references/recipes.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| ResultId | INTEGER | no | 1 | — |
| ResultNameId | INTEGER | yes | — | — |
| ResultTypeId | INTEGER | yes | — | — |
| ResultLevel | INTEGER | yes | — | — |
| JobId | INTEGER | yes | — | — |
| SkillId | INTEGER | yes | — | — |

Foreign keys: SkillId → Skills.Id (NO ACTION); JobId → Jobs.Id (NO ACTION)

Indexes: IX_Recipes_SkillId (SkillId); IX_Recipes_JobId (JobId)

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1064](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1064) — `Jondo.Unity.Server.DatabaseManager.EnsureProfessionCatalogSchema(Microsoft.Data.Sqlite.SqliteConnection)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (6)
- READ — [Jondo.Unity.Server/Bots/Outfitter.cs:161](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Bots/Outfitter.cs#L161) — `Jondo.Unity.Server.Bots.Outfitter.ReadCraftable()` — `FROM Recipes`
- READ — [Jondo.Unity.Server/Managers/RecipeManager.cs:181](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/RecipeManager.cs#L181) — `Jondo.Unity.Server.Managers.RecipeManager.LoadFromDatabase()` — `FROM Recipes`
- WRITE — [Jondo.Unity.Server/Managers/RecipeManager.cs:138](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/RecipeManager.cs#L138) — `Jondo.Unity.Server.Managers.RecipeManager.Import(System.Collections.Generic.List<Jondo.Unity.Server.Managers.RecipeDefinition>)` — `INSERT INTO Recipes`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1064](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1064) — `Jondo.Unity.Server.DatabaseManager.EnsureProfessionCatalogSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS Recipes`
- INDEX — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1086](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1086) — `Jondo.Unity.Server.DatabaseManager.EnsureProfessionCatalogSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE INDEX IF NOT EXISTS IX_Recipes_JobId ON Recipes(JobId)`
- INDEX — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1087](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1087) — `Jondo.Unity.Server.DatabaseManager.EnsureProfessionCatalogSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE INDEX IF NOT EXISTS IX_Recipes_SkillId ON Recipes(SkillId)`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Recipes");
SELECT COUNT(*) FROM "Recipes";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
