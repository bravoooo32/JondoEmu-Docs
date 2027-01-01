# GuildProfiles — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./guildprofiles.json) | [all static SQL references](../references/guildprofiles.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| GuildId | INTEGER | no | 1 | — |
| WhenMs | INTEGER | yes | — | 0 |
| Description | TEXT | yes | — | '' |
| MinLevel | INTEGER | yes | — | 0 |
| MaxLevel | INTEGER | yes | — | 0 |
| Tags | BLOB | no | — | — |
| F5 | INTEGER | yes | — | 0 |
| F6 | BLOB | no | — | — |
| Title | TEXT | yes | — | '' |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildStore.cs:266](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L266) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Managers/GuildStore.cs:908](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L908) — `Jondo.Unity.Server.Managers.GuildStore.ProfileOf(long)` — `FROM GuildProfiles`
- WRITE — [Jondo.Unity.Server/Managers/GuildStore.cs:928](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L928) — `Jondo.Unity.Server.Managers.GuildStore.SaveProfile(Jondo.Unity.Server.Managers.GuildStore.Profile)` — `INSERT INTO GuildProfiles`
- DDL — [Jondo.Unity.Server/Managers/GuildStore.cs:266](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L266) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS GuildProfiles`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("GuildProfiles");
SELECT COUNT(*) FROM "GuildProfiles";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
