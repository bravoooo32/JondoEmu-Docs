# HavenBagRooms — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./havenbagrooms.json) | [all static SQL references](../references/havenbagrooms.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/HavenBagStore.cs:68](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L68) — `Jondo.Unity.Server.Managers.HavenBagStore.Initialize()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| RoomId | INTEGER | yes | 2 | — |
| ThemeId | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_HavenBagRooms_1 (CharacterId, RoomId) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Tests/Economy/ShopStoreTests.cs:429](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopStoreTests.cs#L429) — `Jondo.Unity.Tests.Economy.ShopStoreTests.Haven_bag_unlocks_import_existing_decorations_and_refuse_a_second_theme_purchase()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | — | — |
| RoomId | INTEGER | no | — | — |
| ThemeId | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (9)
- READ — [Jondo.Unity.Server/Managers/HavenBagAccess.cs:60](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagAccess.cs#L60) — `Jondo.Unity.Server.Managers.HavenBagAccess.EnsureAccount(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long)` — `FROM HavenBagRooms`
- READ — [Jondo.Unity.Server/Managers/HavenBagStore.cs:116](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L116) — `Jondo.Unity.Server.Managers.HavenBagStore.RoomsOf(long)` — `FROM HavenBagRooms`
- WRITE — [Jondo.Unity.Server/Managers/HavenBagStore.cs:128](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L128) — `Jondo.Unity.Server.Managers.HavenBagStore.RoomsOf(long)` — `INSERT OR IGNORE INTO HavenBagRooms`
- WRITE — [Jondo.Unity.Server/Managers/HavenBagStore.cs:157](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L157) — `Jondo.Unity.Server.Managers.HavenBagStore.SetRoomTheme(long, int, int)` — `UPDATE HavenBagRooms`
- DDL — [Jondo.Unity.Server/Managers/HavenBagStore.cs:68](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L68) — `Jondo.Unity.Server.Managers.HavenBagStore.Initialize()` — `CREATE TABLE IF NOT EXISTS HavenBagRooms`
- DDL — [Jondo.Unity.Tests/Economy/ShopStoreTests.cs:429](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopStoreTests.cs#L429) — `Jondo.Unity.Tests.Economy.ShopStoreTests.Haven_bag_unlocks_import_existing_decorations_and_refuse_a_second_theme_purchase()` (test source; not executed) — `CREATE TABLE HavenBagRooms`
- WRITE — [Jondo.Unity.Tests/Economy/ShopStoreTests.cs:432](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopStoreTests.cs#L432) — `Jondo.Unity.Tests.Economy.ShopStoreTests.Haven_bag_unlocks_import_existing_decorations_and_refuse_a_second_theme_purchase()` (test source; not executed) — `INSERT INTO HavenBagRooms`
- READ — [Jondo.Unity.Tests/Economy/ShopStoreTests.cs:445](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ShopStoreTests.cs#L445) — `Jondo.Unity.Tests.Economy.ShopStoreTests.Haven_bag_unlocks_import_existing_decorations_and_refuse_a_second_theme_purchase()` (test source; not executed) — `FROM HavenBagRooms`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("HavenBagRooms");
SELECT COUNT(*) FROM "HavenBagRooms";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
