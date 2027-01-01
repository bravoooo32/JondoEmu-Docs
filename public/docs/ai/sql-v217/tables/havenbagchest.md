# HavenBagChest — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./havenbagchest.json) | [all static SQL references](../references/havenbagchest.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Uid | INTEGER | no | 1 | — |
| CharacterId | INTEGER | yes | — | — |
| Gid | INTEGER | yes | — | — |
| Quantity | INTEGER | yes | — | 1 |
| Effects | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/HavenBagStore.cs:61](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L61) — `Jondo.Unity.Server.Managers.HavenBagStore.Initialize()`
- CREATE — [Jondo.Unity.Server/Managers/StorageStacks.cs:176](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/StorageStacks.cs#L176) — `Jondo.Unity.Server.Managers.StorageStacks.EnsureTables()`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Unity.Server/Managers/StorageStacks.cs:219](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/StorageStacks.cs#L219) — `Jondo.Unity.Server.Managers.StorageStacks.ShareHavenBagChests(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM HavenBagChest`
- WRITE — [Jondo.Unity.Server/Managers/StorageStacks.cs:225](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/StorageStacks.cs#L225) — `Jondo.Unity.Server.Managers.StorageStacks.ShareHavenBagChests(Microsoft.Data.Sqlite.SqliteConnection)` — `DELETE FROM HavenBagChest`
- DDL — [Jondo.Unity.Server/Managers/HavenBagStore.cs:61](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/HavenBagStore.cs#L61) — `Jondo.Unity.Server.Managers.HavenBagStore.Initialize()` — `CREATE TABLE IF NOT EXISTS HavenBagChest`
- DDL — [Jondo.Unity.Server/Managers/StorageStacks.cs:176](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/StorageStacks.cs#L176) — `Jondo.Unity.Server.Managers.StorageStacks.EnsureTables()` — `CREATE TABLE IF NOT EXISTS HavenBagChest`
- WRITE — [Jondo.Unity.Tests/Combat/EpicModeTests.cs:279](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/EpicModeTests.cs#L279) — `Jondo.Unity.Tests.Combat.EpicModeTests.Starting_again_takes_what_he_carries_and_leaves_the_rest()` (test source; not executed) — `INSERT OR REPLACE INTO HavenBagChest`
- READ — [Jondo.Unity.Tests/Combat/EpicModeTests.cs:310](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/EpicModeTests.cs#L310) — `Jondo.Unity.Tests.Combat.EpicModeTests.Starting_again_takes_what_he_carries_and_leaves_the_rest()` (test source; not executed) — `FROM HavenBagChest`
- WRITE — [Jondo.Unity.Tests/Economy/StorageTests.cs:259](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/StorageTests.cs#L259) — `Jondo.Unity.Tests.Economy.StorageTests.The_chests_each_character_had_are_gathered_in_the_account_s()` (test source; not executed) — `INSERT INTO HavenBagChest`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("HavenBagChest");
SELECT COUNT(*) FROM "HavenBagChest";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
