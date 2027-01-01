# GuildContributions — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./guildcontributions.json) | [all static SQL references](../references/guildcontributions.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| Week | TEXT | yes | 2 | — |
| Done | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_GuildContributions_1 (CharacterId, Week) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildStore.cs:233](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L233) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (5)
- READ — [Jondo.Unity.Server/Managers/GuildStore.cs:649](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L649) — `Jondo.Unity.Server.Managers.GuildStore.ContributedBy(long)` — `FROM GuildContributions`
- READ — [Jondo.Unity.Server/Managers/GuildStore.cs:1092](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1092) — `Jondo.Unity.Server.Managers.GuildStore.ContributionsLeft(long)` — `FROM GuildContributions`
- WRITE — [Jondo.Unity.Server/Managers/GuildStore.cs:1110](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1110) — `Jondo.Unity.Server.Managers.GuildStore.Contribute(long, long)` — `INSERT INTO GuildContributions`
- DDL — [Jondo.Unity.Server/Managers/GuildStore.cs:233](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L233) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS GuildContributions`
- WRITE — [Jondo.Unity.Tests/World/GuildStateFlowTests.cs:398](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildStateFlowTests.cs#L398) — `Jondo.Unity.Tests.World.GuildStateFlowTests.Oversized_persisted_contribution_totals_fail_instead_of_wrapping()` (test source; not executed) — `UPDATE GuildContributions`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("GuildContributions");
SELECT COUNT(*) FROM "GuildContributions";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
