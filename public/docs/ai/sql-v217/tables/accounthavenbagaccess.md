# AccountHavenBagAccess — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./accounthavenbagaccess.json) | [all static SQL references](../references/accounthavenbagaccess.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/HavenBagAccess.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagAccess.cs#L19) — `Jondo.Unity.Server.Managers.HavenBagAccess.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | no | 1 | — |
| Rooms | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Unity.Server/Managers/HavenBagAccess.cs:135](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagAccess.cs#L135) — `Jondo.Unity.Server.Managers.HavenBagAccess.RoomsFor(long)` — `FROM AccountHavenBagAccess`
- WRITE — [Jondo.Unity.Server/Managers/HavenBagAccess.cs:54](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagAccess.cs#L54) — `Jondo.Unity.Server.Managers.HavenBagAccess.EnsureAccount(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long)` — `INSERT OR IGNORE INTO AccountHavenBagAccess`
- WRITE — [Jondo.Unity.Server/Managers/HavenBagAccess.cs:65](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagAccess.cs#L65) — `Jondo.Unity.Server.Managers.HavenBagAccess.EnsureAccount(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long)` — `UPDATE AccountHavenBagAccess`
- WRITE — [Jondo.Unity.Server/Managers/HavenBagAccess.cs:111](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagAccess.cs#L111) — `Jondo.Unity.Server.Managers.HavenBagAccess.GrantRooms(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, int)` — `UPDATE AccountHavenBagAccess`
- DDL — [Jondo.Unity.Server/Managers/HavenBagAccess.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagAccess.cs#L19) — `Jondo.Unity.Server.Managers.HavenBagAccess.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS AccountHavenBagAccess`
- READ — [Jondo.Unity.Tests/Economy/ShopStoreTests.cs:441](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopStoreTests.cs#L441) — `Jondo.Unity.Tests.Economy.ShopStoreTests.Haven_bag_unlocks_import_existing_decorations_and_refuse_a_second_theme_purchase()` (test source; not executed) — `FROM AccountHavenBagAccess`
- READ — [Jondo.Unity.Tests/Economy/ShopStoreTests.cs:459](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopStoreTests.cs#L459) — `Jondo.Unity.Tests.Economy.ShopStoreTests.Haven_bag_rooms_start_at_two_are_account_wide_and_never_exceed_twenty()` (test source; not executed) — `FROM AccountHavenBagAccess`
- WRITE — [Jondo.Unity.Tests/World/ShopHavenBagTests.cs:41](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/ShopHavenBagTests.cs#L41) — `Jondo.Unity.Tests.World.ShopHavenBagTests.Cleanup(params long[])` (test source; not executed) — `DELETE FROM AccountHavenBagAccess`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AccountHavenBagAccess");
SELECT COUNT(*) FROM "AccountHavenBagAccess";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
