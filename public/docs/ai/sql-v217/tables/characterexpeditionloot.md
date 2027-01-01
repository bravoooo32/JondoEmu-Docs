# CharacterExpeditionLoot — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characterexpeditionloot.json) | [all static SQL references](../references/characterexpeditionloot.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Expeditions.cs:340](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Expeditions.cs#L340) — `Jondo.Unity.Server.Managers.Expeditions.EnsureTable(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| DungeonId | INTEGER | yes | 2 | — |
| MapId | INTEGER | yes | 3 | — |
| Week | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterExpeditionLoot_1 (CharacterId, DungeonId, MapId) UNIQUE

## Static SQL read/write/migration candidates (2)
- WRITE — [Jondo.Unity.Server/Managers/Expeditions.cs:325](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Expeditions.cs#L325) — `Jondo.Unity.Server.Managers.Expeditions.ClaimRoom(Microsoft.Data.Sqlite.SqliteConnection, long, int, long, System.DateTimeOffset)` — `INSERT INTO CharacterExpeditionLoot`
- DDL — [Jondo.Unity.Server/Managers/Expeditions.cs:340](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Expeditions.cs#L340) — `Jondo.Unity.Server.Managers.Expeditions.EnsureTable(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS CharacterExpeditionLoot`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterExpeditionLoot");
SELECT COUNT(*) FROM "CharacterExpeditionLoot";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
