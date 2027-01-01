# GuildMissionDraws — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./guildmissiondraws.json) | [all static SQL references](../references/guildmissiondraws.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildStore.cs:186](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L186) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| GuildId | INTEGER | yes | 1 | — |
| Week | TEXT | yes | 2 | — |
| Slot | INTEGER | yes | 3 | — |
| MissionId | INTEGER | yes | — | — |
| Uuid | TEXT | yes | — | — |
| ObjectiveId | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_GuildMissionDraws_1 (GuildId, Week, Slot) UNIQUE

## Static SQL read/write/migration candidates (5)
- READ — [Jondo.Unity.Server/Managers/GuildMissions.cs:397](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildMissions.cs#L397) — `Jondo.Unity.Server.Managers.GuildMissions.Stored(long, string)` — `FROM GuildMissionDraws`
- WRITE — [Jondo.Unity.Server/Managers/GuildMissions.cs:211](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildMissions.cs#L211) — `Jondo.Unity.Server.Managers.GuildMissions.Of(long, System.DateTimeOffset)` — `INSERT OR IGNORE INTO GuildMissionDraws`
- WRITE — [Jondo.Unity.Server/Managers/GuildMissions.cs:263](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildMissions.cs#L263) — `Jondo.Unity.Server.Managers.GuildMissions.Reroll(long, string, System.DateTimeOffset, System.Random, System.Func<bool>)` — `UPDATE GuildMissionDraws`
- DDL — [Jondo.Unity.Server/Managers/GuildStore.cs:186](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L186) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS GuildMissionDraws`
- WRITE — [Jondo.Unity.Tests/World/GuildStateFlowTests.cs:479](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildStateFlowTests.cs#L479) — `Jondo.Unity.Tests.World.GuildStateFlowTests.SeedMission(long, string, Jondo.Unity.Server.Managers.GuildMissions.Mission)` (test source; not executed) — `INSERT INTO GuildMissionDraws`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("GuildMissionDraws");
SELECT COUNT(*) FROM "GuildMissionDraws";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
