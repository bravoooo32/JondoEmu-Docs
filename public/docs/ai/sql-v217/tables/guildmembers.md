# GuildMembers — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./guildmembers.json) | [all static SQL references](../references/guildmembers.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| GuildId | INTEGER | yes | — | — |
| Rank | INTEGER | yes | — | 1 |
| JoinedUtcMs | INTEGER | yes | — | 0 |
| Experience | INTEGER | yes | — | 0 |
| Note | TEXT | yes | — | '' |
| NoteMs | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: IdxGuildMembersGuild (GuildId)

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildStore.cs:155](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L155) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| GuildId | INTEGER | yes | — | — |
| Rank | INTEGER | yes | — | 1 |
| JoinedUtcMs | INTEGER | yes | — | 0 |
| Experience | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L38) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.ShopAccountServicesTests()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| GuildId | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (19)
- READ — [Jondo.Unity.Server/Managers/GuildStore.cs:425](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L425) — `Jondo.Unity.Server.Managers.GuildStore.GuildOf(long)` — `FROM GuildMembers`
- READ — [Jondo.Unity.Server/Managers/GuildStore.cs:489](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L489) — `Jondo.Unity.Server.Managers.GuildStore.RankOf(long)` — `FROM GuildMembers`
- READ — [Jondo.Unity.Server/Managers/GuildStore.cs:535](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L535) — `Jondo.Unity.Server.Managers.GuildStore.Members(long)` — `FROM GuildMembers`
- WRITE — [Jondo.Unity.Server/Managers/GuildStore.cs:369](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L369) — `Jondo.Unity.Server.Managers.GuildStore.Create(long, string, int, int, int, int)` — `INSERT OR REPLACE INTO GuildMembers`
- WRITE — [Jondo.Unity.Server/Managers/GuildStore.cs:579](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L579) — `Jondo.Unity.Server.Managers.GuildStore.Join(long, long, int)` — `INSERT OR REPLACE INTO GuildMembers`
- WRITE — [Jondo.Unity.Server/Managers/GuildStore.cs:621](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L621) — `Jondo.Unity.Server.Managers.GuildStore.SetNote(long, string, long)` — `UPDATE GuildMembers`
- DDL — [Jondo.Unity.Server/Managers/GuildStore.cs:155](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L155) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS GuildMembers`
- DDL — [Jondo.Unity.Server/Managers/GuildStore.cs:285](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L285) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `ALTER TABLE GuildMembers`
- MIGRATION — [Jondo.Unity.Server/Managers/GuildStore.cs:285](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L285) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `ADD COLUMN {column}`
- INDEX — [Jondo.Unity.Server/Managers/GuildStore.cs:162](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L162) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE INDEX IF NOT EXISTS IdxGuildMembersGuild ON GuildMembers (GuildId)`
- DDL — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L38) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.ShopAccountServicesTests()` (test source; not executed) — `CREATE TABLE GuildMembers`
- READ — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:244](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L244) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.Restore_uses_the_original_id_and_preserves_progress_inventory_effects_and_binary_values()` (test source; not executed) — `FROM GuildMembers`
- WRITE — [Jondo.Unity.Tests/World/GuildRankTests.cs:47](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildRankTests.cs#L47) — `Jondo.Unity.Tests.World.GuildRankTests.JoinedLongAgo()` (test source; not executed) — `UPDATE GuildMembers`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("GuildMembers");
SELECT COUNT(*) FROM "GuildMembers";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
