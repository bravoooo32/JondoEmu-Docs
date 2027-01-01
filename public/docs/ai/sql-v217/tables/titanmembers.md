# TitanMembers — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./titanmembers.json) | [all static SQL references](../references/titanmembers.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GargandiasWeek.cs:74](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GargandiasWeek.cs#L74) — `Jondo.Unity.Server.Managers.GargandiasWeek.Record(Microsoft.Data.Sqlite.SqliteConnection, long, long[], long)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| World | INTEGER | no | 3 | — |
| Week | INTEGER | no | 2 | — |
| Team | TEXT | no | 4 | — |
| Player | INTEGER | no | 1 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_TitanMembers_1 (Player, Week, World, Team) UNIQUE

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Managers/GargandiasWeek.cs:121](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GargandiasWeek.cs#L121) — `Jondo.Unity.Server.Managers.GargandiasWeek.Pending(Microsoft.Data.Sqlite.SqliteConnection, long, long)` — `FROM TitanMembers`
- WRITE — [Jondo.Unity.Server/Managers/GargandiasWeek.cs:86](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GargandiasWeek.cs#L86) — `Jondo.Unity.Server.Managers.GargandiasWeek.Record(Microsoft.Data.Sqlite.SqliteConnection, long, long[], long)` — `INSERT OR IGNORE INTO TitanMembers`
- DDL — [Jondo.Unity.Server/Managers/GargandiasWeek.cs:74](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GargandiasWeek.cs#L74) — `Jondo.Unity.Server.Managers.GargandiasWeek.Record(Microsoft.Data.Sqlite.SqliteConnection, long, long[], long)` — `CREATE TABLE IF NOT EXISTS TitanMembers`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("TitanMembers");
SELECT COUNT(*) FROM "TitanMembers";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
