# GuildRaidScores — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./guildraidscores.json) | [all static SQL references](../references/guildraidscores.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| GuildId | INTEGER | yes | 1 | — |
| RaidId | INTEGER | yes | 2 | — |
| Week | TEXT | yes | 3 | — |
| Score | INTEGER | yes | — | 0 |
| Runs | INTEGER | yes | — | 0 |
| BestUtcMs | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_GuildRaidScores_1 (GuildId, RaidId, Week) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildStore.cs:239](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L239) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Unity.Server/Managers/GuildStore.cs:1195](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1195) — `Jondo.Unity.Server.Managers.GuildStore.RecordRaidScore(long, int, long, System.DateTimeOffset, long, System.Collections.Generic.IReadOnlyList<long>)` — `FROM GuildRaidScores`
- READ — [Jondo.Unity.Server/Managers/GuildStore.cs:1244](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1244) — `Jondo.Unity.Server.Managers.GuildStore.BestRaidScore(long, int, System.DateTimeOffset)` — `FROM GuildRaidScores`
- READ — [Jondo.Unity.Server/Managers/GuildStore.cs:1266](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1266) — `Jondo.Unity.Server.Managers.GuildStore.Ladder(int, System.DateTimeOffset, int)` — `FROM GuildRaidScores`
- WRITE — [Jondo.Unity.Server/Managers/GuildStore.cs:1206](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1206) — `Jondo.Unity.Server.Managers.GuildStore.RecordRaidScore(long, int, long, System.DateTimeOffset, long, System.Collections.Generic.IReadOnlyList<long>)` — `INSERT INTO GuildRaidScores`
- DDL — [Jondo.Unity.Server/Managers/GuildStore.cs:239](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L239) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS GuildRaidScores`
- DDL — [Jondo.Unity.Server/Managers/GuildStore.cs:298](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L298) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `ALTER TABLE GuildRaidScores`
- MIGRATION — [Jondo.Unity.Server/Managers/GuildStore.cs:298](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L298) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `ADD BestDurationMs INTEGER NOT NULL DEFAULT 0`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("GuildRaidScores");
SELECT COUNT(*) FROM "GuildRaidScores";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
