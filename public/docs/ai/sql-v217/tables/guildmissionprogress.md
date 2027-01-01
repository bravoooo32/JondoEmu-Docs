# GuildMissionProgress — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./guildmissionprogress.json) | [all static SQL references](../references/guildmissionprogress.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildStore.cs:208](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L208) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| GuildId | INTEGER | yes | 1 | — |
| Week | TEXT | yes | 2 | — |
| Slot | INTEGER | yes | 3 | — |
| CharacterId | INTEGER | yes | 4 | — |
| Count | INTEGER | yes | — | 0 |
| Done | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_GuildMissionProgress_1 (GuildId, Week, Slot, CharacterId) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/GuildMissions.cs:347](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildMissions.cs#L347) — `Jondo.Unity.Server.Managers.GuildMissions.StandingsOf(long, long, System.DateTimeOffset)` — `FROM GuildMissionProgress`
- WRITE — [Jondo.Unity.Server/Managers/GuildMissions.cs:266](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildMissions.cs#L266) — `Jondo.Unity.Server.Managers.GuildMissions.Reroll(long, string, System.DateTimeOffset, System.Random, System.Func<bool>)` — `DELETE FROM GuildMissionProgress`
- WRITE — [Jondo.Unity.Server/Managers/GuildMissions.cs:377](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildMissions.cs#L377) — `Jondo.Unity.Server.Managers.GuildMissions.Advance(long, long, Jondo.Unity.Server.Managers.GuildMissions.Drawn, int, System.DateTimeOffset)` — `INSERT INTO GuildMissionProgress`
- DDL — [Jondo.Unity.Server/Managers/GuildStore.cs:208](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L208) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS GuildMissionProgress`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("GuildMissionProgress");
SELECT COUNT(*) FROM "GuildMissionProgress";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
