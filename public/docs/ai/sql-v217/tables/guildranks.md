# GuildRanks — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./guildranks.json) | [all static SQL references](../references/guildranks.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| GuildId | INTEGER | yes | 1 | — |
| RankId | INTEGER | yes | 2 | — |
| Name | TEXT | yes | — | '' |
| Rights | BLOB | no | — | — |
| Flag | INTEGER | yes | — | 0 |
| Icon | INTEGER | yes | — | 0 |
| Ord | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_GuildRanks_1 (GuildId, RankId) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildStore.cs:248](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L248) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (6)
- READ — [Jondo.Unity.Server/Managers/GuildStore.cs:682](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L682) — `Jondo.Unity.Server.Managers.GuildStore.Ranks(long)` — `FROM GuildRanks`
- WRITE — [Jondo.Unity.Server/Managers/GuildStore.cs:717](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L717) — `Jondo.Unity.Server.Managers.GuildStore.SaveRank(Microsoft.Data.Sqlite.SqliteConnection, Jondo.Unity.Server.Managers.GuildStore.Rank)` — `INSERT INTO GuildRanks`
- WRITE — [Jondo.Unity.Server/Managers/GuildStore.cs:781](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L781) — `Jondo.Unity.Server.Managers.GuildStore.DeleteRank(long, int, int)` — `DELETE FROM GuildRanks`
- DDL — [Jondo.Unity.Server/Managers/GuildStore.cs:248](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L248) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS GuildRanks`
- WRITE — [Jondo.Unity.Tests/World/GuildRankFlowTests.cs:206](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildRankFlowTests.cs#L206) — `Jondo.Unity.Tests.World.GuildRankFlowTests.Older_guilds_without_saved_ranks_use_and_persist_the_server_default_template()` (test source; not executed) — `DELETE FROM GuildRanks`
- READ — [Jondo.Unity.Tests/World/GuildRankFlowTests.cs:213](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildRankFlowTests.cs#L213) — `Jondo.Unity.Tests.World.GuildRankFlowTests.Older_guilds_without_saved_ranks_use_and_persist_the_server_default_template()` (test source; not executed) — `FROM GuildRanks`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("GuildRanks");
SELECT COUNT(*) FROM "GuildRanks";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
