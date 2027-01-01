# GuildMissionInterest — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./guildmissioninterest.json) | [all static SQL references](../references/guildmissioninterest.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildStore.cs:195](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L195) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| GuildId | INTEGER | yes | 1 | — |
| Week | TEXT | yes | 2 | — |
| Slot | INTEGER | yes | 3 | — |
| CharacterId | INTEGER | yes | 4 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_GuildMissionInterest_1 (GuildId, Week, Slot, CharacterId) UNIQUE

## Static SQL read/write/migration candidates (5)
- READ — [Jondo.Unity.Server/Managers/GuildMissions.cs:306](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildMissions.cs#L306) — `Jondo.Unity.Server.Managers.GuildMissions.InterestOf(long, System.DateTimeOffset)` — `FROM GuildMissionInterest`
- WRITE — [Jondo.Unity.Server/Managers/GuildMissions.cs:267](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildMissions.cs#L267) — `Jondo.Unity.Server.Managers.GuildMissions.Reroll(long, string, System.DateTimeOffset, System.Random, System.Func<bool>)` — `DELETE FROM GuildMissionInterest`
- WRITE — [Jondo.Unity.Server/Managers/GuildMissions.cs:290](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildMissions.cs#L290) — `Jondo.Unity.Server.Managers.GuildMissions.SetInterest(long, int, long, bool, System.DateTimeOffset)` — `INSERT OR IGNORE INTO GuildMissionInterest`
- WRITE — [Jondo.Unity.Server/Managers/GuildMissions.cs:291](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildMissions.cs#L291) — `Jondo.Unity.Server.Managers.GuildMissions.SetInterest(long, int, long, bool, System.DateTimeOffset)` — `DELETE FROM GuildMissionInterest`
- DDL — [Jondo.Unity.Server/Managers/GuildStore.cs:195](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L195) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS GuildMissionInterest`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("GuildMissionInterest");
SELECT COUNT(*) FROM "GuildMissionInterest";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
