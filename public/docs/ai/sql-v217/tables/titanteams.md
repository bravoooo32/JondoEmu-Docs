# TitanTeams — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./titanteams.json) | [all static SQL references](../references/titanteams.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GargandiasWeek.cs:72](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GargandiasWeek.cs#L72) — `Jondo.Unity.Server.Managers.GargandiasWeek.Record(Microsoft.Data.Sqlite.SqliteConnection, long, long[], long)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| World | INTEGER | no | 1 | — |
| Week | INTEGER | no | 2 | — |
| Team | TEXT | no | 3 | — |
| Score | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_TitanTeams_1 (World, Week, Team) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/GargandiasWeek.cs:122](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GargandiasWeek.cs#L122) — `Jondo.Unity.Server.Managers.GargandiasWeek.Pending(Microsoft.Data.Sqlite.SqliteConnection, long, long)` — `JOIN TitanTeams`
- READ — [Jondo.Unity.Server/Managers/GargandiasWeek.cs:127](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GargandiasWeek.cs#L127) — `Jondo.Unity.Server.Managers.GargandiasWeek.Pending(Microsoft.Data.Sqlite.SqliteConnection, long, long)` — `JOIN TitanTeams`
- WRITE — [Jondo.Unity.Server/Managers/GargandiasWeek.cs:91](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GargandiasWeek.cs#L91) — `Jondo.Unity.Server.Managers.GargandiasWeek.Record(Microsoft.Data.Sqlite.SqliteConnection, long, long[], long)` — `INSERT INTO TitanTeams`
- DDL — [Jondo.Unity.Server/Managers/GargandiasWeek.cs:72](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GargandiasWeek.cs#L72) — `Jondo.Unity.Server.Managers.GargandiasWeek.Record(Microsoft.Data.Sqlite.SqliteConnection, long, long[], long)` — `CREATE TABLE IF NOT EXISTS TitanTeams`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("TitanTeams");
SELECT COUNT(*) FROM "TitanTeams";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
