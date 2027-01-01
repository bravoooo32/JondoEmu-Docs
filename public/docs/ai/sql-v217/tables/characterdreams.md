# CharacterDreams — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./characterdreams.json) | [all static SQL references](../references/characterdreams.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Json | TEXT | yes | — | — |
| UpdatedAt | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:406](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L406) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5468](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5468) — `Jondo.Unity.Server.DatabaseManager.LoadDream(long)` — `FROM CharacterDreams`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5429](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5429) — `Jondo.Unity.Server.DatabaseManager.SaveDream(long, string)` — `INSERT INTO CharacterDreams`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5450](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5450) — `Jondo.Unity.Server.DatabaseManager.DeleteDream(long)` — `DELETE FROM CharacterDreams`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:406](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L406) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS CharacterDreams`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterDreams");
SELECT COUNT(*) FROM "CharacterDreams";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
