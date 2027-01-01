# GuildActivityWeeks — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./guildactivityweeks.json) | [all static SQL references](../references/guildactivityweeks.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildStore.cs:176](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L176) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| GuildId | INTEGER | yes | 1 | — |
| Week | TEXT | yes | 2 | — |
| ActivityId | INTEGER | yes | — | 0 |
| NextActivityId | INTEGER | yes | — | 0 |
| Points | INTEGER | yes | — | 0 |
| Preferences | BLOB | no | — | — |
| NextPreferences | BLOB | no | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_GuildActivityWeeks_1 (GuildId, Week) UNIQUE

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Managers/GuildActivity.cs:124](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildActivity.cs#L124) — `Jondo.Unity.Server.Managers.GuildActivity.Of(long, System.DateTimeOffset)` — `FROM GuildActivityWeeks`
- WRITE — [Jondo.Unity.Server/Managers/GuildActivity.cs:144](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildActivity.cs#L144) — `Jondo.Unity.Server.Managers.GuildActivity.Save(Jondo.Unity.Server.Managers.GuildActivity.Week)` — `INSERT INTO GuildActivityWeeks`
- DDL — [Jondo.Unity.Server/Managers/GuildStore.cs:176](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L176) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS GuildActivityWeeks`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("GuildActivityWeeks");
SELECT COUNT(*) FROM "GuildActivityWeeks";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
