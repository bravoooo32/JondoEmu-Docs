# WakfuBuilds — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfubuilds.json) | [all static SQL references](../references/wakfubuilds.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Builds/SqliteBuilds.cs:16](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Builds/SqliteBuilds.cs#L16) — `Jondo.Wakfu.Server.Builds.SqliteBuilds.SqliteBuilds(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Owner | INTEGER | yes | 1 | — |
| Build | INTEGER | yes | 2 | — |
| Name | TEXT | yes | — | — |
| Level | INTEGER | yes | — | — |
| Icon | INTEGER | yes | — | — |
| Worn | TEXT | yes | — | — |
| Active | TEXT | no | — | — |
| Passive | TEXT | no | — | — |
| Mechanic | INTEGER | yes | — | — |
| Points | TEXT | yes | — | — |
| InUse | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuBuilds_1 (Owner, Build) UNIQUE

### Test fixture
- CREATE — [Jondo.Wakfu.Tests/LevelBuildTests.cs:377](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Tests/LevelBuildTests.cs#L377) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Owner | INTEGER | yes | 1 | — |
| Build | INTEGER | yes | 2 | — |
| Name | TEXT | yes | — | — |
| Level | INTEGER | yes | — | — |
| Icon | INTEGER | yes | — | — |
| Worn | TEXT | yes | — | — |
| Active | TEXT | no | — | — |
| Passive | TEXT | no | — | — |
| Mechanic | INTEGER | yes | — | — |
| Points | TEXT | yes | — | — |
| InUse | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuBuilds_1 (Owner, Build) UNIQUE

## Static SQL read/write/migration candidates (11)
- READ — [Jondo.Wakfu.Server/Builds/SqliteBuilds.cs:49](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Builds/SqliteBuilds.cs#L49) — `Jondo.Wakfu.Server.Builds.SqliteBuilds.Of(long)` — `FROM WakfuBuilds`
- READ — [Jondo.Wakfu.Server/Builds/SqliteBuilds.cs:98](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Builds/SqliteBuilds.cs#L98) — `Jondo.Wakfu.Server.Builds.SqliteBuilds.Before(long)` — `FROM WakfuBuilds`
- WRITE — [Jondo.Wakfu.Server/Builds/SqliteBuilds.cs:78](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Builds/SqliteBuilds.cs#L78) — `Jondo.Wakfu.Server.Builds.SqliteBuilds.Save(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, long, Jondo.Wakfu.Server.Builds.Build)` — `INSERT INTO WakfuBuilds`
- WRITE — [Jondo.Wakfu.Server/Builds/SqliteBuilds.cs:89](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Builds/SqliteBuilds.cs#L89) — `Jondo.Wakfu.Server.Builds.SqliteBuilds.Delete(long, int)` — `DELETE FROM WakfuBuilds`
- WRITE — [Jondo.Wakfu.Server/Builds/SqliteBuilds.cs:92](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Builds/SqliteBuilds.cs#L92) — `Jondo.Wakfu.Server.Builds.SqliteBuilds.Use(long, int)` — `UPDATE WakfuBuilds`
- DDL — [Jondo.Wakfu.Server/Builds/SqliteBuilds.cs:16](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Builds/SqliteBuilds.cs#L16) — `Jondo.Wakfu.Server.Builds.SqliteBuilds.SqliteBuilds(string)` — `CREATE TABLE IF NOT EXISTS WakfuBuilds`
- DDL — [Jondo.Wakfu.Server/Builds/SqliteBuilds.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Builds/SqliteBuilds.cs#L33) — `Jondo.Wakfu.Server.Builds.SqliteBuilds.SqliteBuilds(string)` — `ALTER TABLE WakfuBuilds`
- MIGRATION — [Jondo.Wakfu.Server/Builds/SqliteBuilds.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Builds/SqliteBuilds.cs#L33) — `Jondo.Wakfu.Server.Builds.SqliteBuilds.SqliteBuilds(string)` — `ADD COLUMN {later} INTEGER NOT NULL DEFAULT 0`
- DDL — [Jondo.Wakfu.Tests/LevelBuildTests.cs:377](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Tests/LevelBuildTests.cs#L377) (test source; not executed) — `CREATE TABLE WakfuBuilds`
- WRITE — [Jondo.Wakfu.Tests/LevelBuildTests.cs:379](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Tests/LevelBuildTests.cs#L379) (test source; not executed) — `INSERT INTO WakfuBuilds`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuBuilds");
SELECT COUNT(*) FROM "WakfuBuilds";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
