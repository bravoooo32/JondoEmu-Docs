# CharacterKeyring — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./characterkeyring.json) | [all static SQL references](../references/characterkeyring.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| DungeonId | INTEGER | yes | 2 | — |
| Week | TEXT | yes | — | '' |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterKeyring_1 (CharacterId, DungeonId) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DungeonKeyring.cs:45](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonKeyring.cs#L45) — `Jondo.Unity.Server.Managers.DungeonKeyring.EnsureTable(Microsoft.Data.Sqlite.SqliteConnection)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (7)
- READ — [Jondo.Unity.Server/Managers/DungeonKeyring.cs:91](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonKeyring.cs#L91) — `Jondo.Unity.Server.Managers.DungeonKeyring.FreeEntryLeft(long, int, System.DateTime)` — `FROM CharacterKeyring`
- READ — [Jondo.Unity.Server/Managers/DungeonKeyring.cs:115](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonKeyring.cs#L115) — `Jondo.Unity.Server.Managers.DungeonKeyring.SpentDungeons(long, System.DateTime)` — `FROM CharacterKeyring`
- WRITE — [Jondo.Unity.Server/Managers/DungeonKeyring.cs:136](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonKeyring.cs#L136) — `Jondo.Unity.Server.Managers.DungeonKeyring.RestoreFreeEntry(long, int)` — `DELETE FROM CharacterKeyring`
- WRITE — [Jondo.Unity.Server/Managers/DungeonKeyring.cs:155](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonKeyring.cs#L155) — `Jondo.Unity.Server.Managers.DungeonKeyring.SpendFreeEntry(long, int, System.DateTime)` — `INSERT INTO CharacterKeyring`
- WRITE — [Jondo.Unity.Server/Managers/DungeonKeyring.cs:179](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonKeyring.cs#L179) — `Jondo.Unity.Server.Managers.DungeonKeyring.TrySpendFreeEntry(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, int, System.DateTime)` — `INSERT INTO CharacterKeyring`
- DDL — [Jondo.Unity.Server/Managers/DungeonKeyring.cs:45](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonKeyring.cs#L45) — `Jondo.Unity.Server.Managers.DungeonKeyring.EnsureTable(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS CharacterKeyring`
- WRITE — [Jondo.Unity.Tests/World/DungeonSessionTests.cs:128](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/DungeonSessionTests.cs#L128) — `Jondo.Unity.Tests.World.DungeonSessionTests.Keyring_use_is_weekly_per_character_and_does_not_consume_the_ring()` (test source; not executed) — `DELETE FROM CharacterKeyring`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterKeyring");
SELECT COUNT(*) FROM "CharacterKeyring";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
