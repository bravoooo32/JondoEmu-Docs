# GuildAcknowledgments — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./guildacknowledgments.json) | [all static SQL references](../references/guildacknowledgments.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildStore.cs:223](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L223) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Pending | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/GuildActivity.cs:184](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildActivity.cs#L184) — `Jondo.Unity.Server.Managers.GuildActivity.AcknowledgmentsOf(long)` — `FROM GuildAcknowledgments`
- WRITE — [Jondo.Unity.Server/Managers/GuildActivity.cs:197](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildActivity.cs#L197) — `Jondo.Unity.Server.Managers.GuildActivity.Acknowledge(long, int)` — `INSERT INTO GuildAcknowledgments`
- WRITE — [Jondo.Unity.Server/Managers/GuildActivity.cs:210](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildActivity.cs#L210) — `Jondo.Unity.Server.Managers.GuildActivity.TakeAcknowledgments(long, int)` — `UPDATE GuildAcknowledgments`
- DDL — [Jondo.Unity.Server/Managers/GuildStore.cs:223](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L223) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS GuildAcknowledgments`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("GuildAcknowledgments");
SELECT COUNT(*) FROM "GuildAcknowledgments";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
