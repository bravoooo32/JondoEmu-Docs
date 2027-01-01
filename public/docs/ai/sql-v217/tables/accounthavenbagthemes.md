# AccountHavenBagThemes — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./accounthavenbagthemes.json) | [all static SQL references](../references/accounthavenbagthemes.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/HavenBagAccess.cs:22](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagAccess.cs#L22) — `Jondo.Unity.Server.Managers.HavenBagAccess.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | yes | 1 | — |
| ThemeId | INTEGER | yes | 2 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_AccountHavenBagThemes_1 (AccountId, ThemeId) UNIQUE

## Static SQL read/write/migration candidates (9)
- READ — [Jondo.Unity.Server/Managers/HavenBagAccess.cs:85](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagAccess.cs#L85) — `Jondo.Unity.Server.Managers.HavenBagAccess.OwnsTheme(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, int)` — `FROM AccountHavenBagThemes`
- READ — [Jondo.Unity.Server/Managers/HavenBagAccess.cs:151](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagAccess.cs#L151) — `Jondo.Unity.Server.Managers.HavenBagAccess.ThemesFor(long)` — `FROM AccountHavenBagThemes`
- WRITE — [Jondo.Unity.Server/Managers/HavenBagAccess.cs:73](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagAccess.cs#L73) — `Jondo.Unity.Server.Managers.HavenBagAccess.EnsureAccount(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long)` — `INSERT OR IGNORE INTO AccountHavenBagThemes`
- WRITE — [Jondo.Unity.Server/Managers/HavenBagAccess.cs:101](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagAccess.cs#L101) — `Jondo.Unity.Server.Managers.HavenBagAccess.GrantTheme(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, int)` — `INSERT INTO AccountHavenBagThemes`
- DDL — [Jondo.Unity.Server/Managers/HavenBagAccess.cs:22](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagAccess.cs#L22) — `Jondo.Unity.Server.Managers.HavenBagAccess.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS AccountHavenBagThemes`
- READ — [Jondo.Unity.Tests/Economy/ShopStoreTests.cs:442](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopStoreTests.cs#L442) — `Jondo.Unity.Tests.Economy.ShopStoreTests.Haven_bag_unlocks_import_existing_decorations_and_refuse_a_second_theme_purchase()` (test source; not executed) — `FROM AccountHavenBagThemes`
- READ — [Jondo.Unity.Tests/Economy/ShopStoreTests.cs:443](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopStoreTests.cs#L443) — `Jondo.Unity.Tests.Economy.ShopStoreTests.Haven_bag_unlocks_import_existing_decorations_and_refuse_a_second_theme_purchase()` (test source; not executed) — `FROM AccountHavenBagThemes`
- READ — [Jondo.Unity.Tests/Economy/ShopStoreTests.cs:449](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopStoreTests.cs#L449) — `Jondo.Unity.Tests.Economy.ShopStoreTests.Haven_bag_unlocks_import_existing_decorations_and_refuse_a_second_theme_purchase()` (test source; not executed) — `FROM AccountHavenBagThemes`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AccountHavenBagThemes");
SELECT COUNT(*) FROM "AccountHavenBagThemes";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
