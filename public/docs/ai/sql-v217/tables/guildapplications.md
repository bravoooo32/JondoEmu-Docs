# GuildApplications — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./guildapplications.json) | [all static SQL references](../references/guildapplications.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| GuildId | INTEGER | yes | 1 | — |
| CharacterId | INTEGER | yes | 2 | — |
| Message | TEXT | yes | — | '' |
| WhenMs | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_GuildApplications_1 (GuildId, CharacterId) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildStore.cs:163](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L163) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (6)
- READ — [Jondo.Unity.Server/Managers/GuildStore.cs:1014](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1014) — `Jondo.Unity.Server.Managers.GuildStore.Applications(long)` — `FROM GuildApplications`
- READ — [Jondo.Unity.Server/Managers/GuildStore.cs:1055](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1055) — `Jondo.Unity.Server.Managers.GuildStore.ApplicationsBy(long)` — `FROM GuildApplications`
- WRITE — [Jondo.Unity.Server/Managers/GuildStore.cs:581](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L581) — `Jondo.Unity.Server.Managers.GuildStore.Join(long, long, int)` — `DELETE FROM GuildApplications`
- WRITE — [Jondo.Unity.Server/Managers/GuildStore.cs:999](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L999) — `Jondo.Unity.Server.Managers.GuildStore.Apply(long, long, string)` — `INSERT OR REPLACE INTO GuildApplications`
- WRITE — [Jondo.Unity.Server/Managers/GuildStore.cs:1043](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1043) — `Jondo.Unity.Server.Managers.GuildStore.DropApplication(long, long)` — `DELETE FROM GuildApplications`
- DDL — [Jondo.Unity.Server/Managers/GuildStore.cs:163](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L163) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS GuildApplications`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("GuildApplications");
SELECT COUNT(*) FROM "GuildApplications";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
