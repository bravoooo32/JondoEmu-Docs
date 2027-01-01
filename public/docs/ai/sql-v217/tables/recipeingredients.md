# RecipeIngredients — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./recipeingredients.json) | [all static SQL references](../references/recipeingredients.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| ResultId | INTEGER | yes | 1 | — |
| Position | INTEGER | yes | 2 | — |
| IngredientId | INTEGER | yes | — | — |
| Quantity | INTEGER | yes | — | — |

Foreign keys: ResultId → Recipes.ResultId (CASCADE)

Indexes: IX_RecipeIngredients_IngredientId (IngredientId); sqlite_autoindex_RecipeIngredients_1 (ResultId, Position) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1075](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1075) — `Jondo.Unity.Server.DatabaseManager.EnsureProfessionCatalogSchema(Microsoft.Data.Sqlite.SqliteConnection)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (5)
- READ — [Jondo.Unity.Server/Managers/RecipeManager.cs:196](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/RecipeManager.cs#L196) — `Jondo.Unity.Server.Managers.RecipeManager.LoadFromDatabase()` — `FROM RecipeIngredients`
- READ — [ModSources/DynamicEconomy.Server/Jondo.DynamicEconomy.Server/NativeMarket.cs:155](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/DynamicEconomy.Server/Jondo.DynamicEconomy.Server/NativeMarket.cs#L155) — `Jondo.DynamicEconomy.Server.NativeMarket.Recipes()` — `FROM RecipeIngredients`
- WRITE — [Jondo.Unity.Server/Managers/RecipeManager.cs:146](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/RecipeManager.cs#L146) — `Jondo.Unity.Server.Managers.RecipeManager.Import(System.Collections.Generic.List<Jondo.Unity.Server.Managers.RecipeDefinition>)` — `INSERT INTO RecipeIngredients`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1075](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1075) — `Jondo.Unity.Server.DatabaseManager.EnsureProfessionCatalogSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS RecipeIngredients`
- INDEX — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1088](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1088) — `Jondo.Unity.Server.DatabaseManager.EnsureProfessionCatalogSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE INDEX IF NOT EXISTS IX_RecipeIngredients_IngredientId ON RecipeIngredients(IngredientId)`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("RecipeIngredients");
SELECT COUNT(*) FROM "RecipeIngredients";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
