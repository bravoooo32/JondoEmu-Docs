# CharacterExpeditionHall — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characterexpeditionhall.json) | [all static SQL references](../references/characterexpeditionhall.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Expeditions.cs:347](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Expeditions.cs#L347) — `Jondo.Unity.Server.Managers.Expeditions.EnsureTable(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| MapId | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Managers/Expeditions.cs:385](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Expeditions.cs#L385) — `Jondo.Unity.Server.Managers.Expeditions.HallOf(long)` — `FROM CharacterExpeditionHall`
- WRITE — [Jondo.Unity.Server/Managers/Expeditions.cs:364](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Expeditions.cs#L364) — `Jondo.Unity.Server.Managers.Expeditions.SetOffFrom(long, long)` — `INSERT INTO CharacterExpeditionHall`
- DDL — [Jondo.Unity.Server/Managers/Expeditions.cs:347](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Expeditions.cs#L347) — `Jondo.Unity.Server.Managers.Expeditions.EnsureTable(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS CharacterExpeditionHall`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterExpeditionHall");
SELECT COUNT(*) FROM "CharacterExpeditionHall";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
