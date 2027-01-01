# GuildLog — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./guildlog.json) | [all static SQL references](../references/guildlog.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| GuildId | INTEGER | yes | — | — |
| WhenMs | INTEGER | yes | — | — |
| Kind | INTEGER | yes | — | — |
| CharacterId | INTEGER | yes | — | 0 |
| Name | TEXT | yes | — | '' |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildStore.cs:258](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L258) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (6)
- READ — [Jondo.Unity.Server/Managers/GuildStore.cs:870](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L870) — `Jondo.Unity.Server.Managers.GuildStore.LogOf(long)` — `FROM GuildLog`
- WRITE — [Jondo.Unity.Server/Managers/GuildStore.cs:835](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L835) — `Jondo.Unity.Server.Managers.GuildStore.WriteLog(Microsoft.Data.Sqlite.SqliteConnection, long, long, int, byte[], long, string)` — `INSERT INTO GuildLog`
- DDL — [Jondo.Unity.Server/Managers/GuildStore.cs:258](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L258) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS GuildLog`
- DDL — [Jondo.Unity.Server/Managers/GuildStore.cs:325](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L325) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `ALTER TABLE GuildLog`
- MIGRATION — [Jondo.Unity.Server/Managers/GuildStore.cs:325](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L325) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `ADD COLUMN {column}`
- WRITE — [Jondo.Unity.Tests/World/GuildWindowTests.cs:195](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildWindowTests.cs#L195) — `Jondo.Unity.Tests.World.GuildWindowTests.The_store_keeps_the_guild_s_doings()` (test source; not executed) — `INSERT INTO GuildLog`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("GuildLog");
SELECT COUNT(*) FROM "GuildLog";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
