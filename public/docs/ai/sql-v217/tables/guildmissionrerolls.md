# GuildMissionRerolls — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./guildmissionrerolls.json) | [all static SQL references](../references/guildmissionrerolls.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildStore.cs:202](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L202) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| GuildId | INTEGER | yes | 1 | — |
| Week | TEXT | yes | 2 | — |
| MissionId | INTEGER | yes | 3 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_GuildMissionRerolls_1 (GuildId, Week, MissionId) UNIQUE

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Managers/GuildMissions.cs:325](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildMissions.cs#L325) — `Jondo.Unity.Server.Managers.GuildMissions.RerolledAway(long, string)` — `FROM GuildMissionRerolls`
- WRITE — [Jondo.Unity.Server/Managers/GuildMissions.cs:265](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildMissions.cs#L265) — `Jondo.Unity.Server.Managers.GuildMissions.Reroll(long, string, System.DateTimeOffset, System.Random, System.Func<bool>)` — `INSERT OR IGNORE INTO GuildMissionRerolls`
- DDL — [Jondo.Unity.Server/Managers/GuildStore.cs:202](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L202) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS GuildMissionRerolls`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("GuildMissionRerolls");
SELECT COUNT(*) FROM "GuildMissionRerolls";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
