# GuildHallChoices — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./guildhallchoices.json) | [all static SQL references](../references/guildhallchoices.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildStore.cs:227](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L227) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| GuildId | INTEGER | no | 1 | — |
| HallId | INTEGER | yes | — | — |
| Theme | INTEGER | yes | — | — |
| ChangedMs | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Managers/GuildHalls.cs:89](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildHalls.cs#L89) — `Jondo.Unity.Server.Managers.GuildHalls.ChoiceOf(long)` — `FROM GuildHallChoices`
- WRITE — [Jondo.Unity.Server/Managers/GuildHalls.cs:119](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildHalls.cs#L119) — `Jondo.Unity.Server.Managers.GuildHalls.Save(Jondo.Unity.Server.Managers.GuildHalls.Choice)` — `INSERT INTO GuildHallChoices`
- DDL — [Jondo.Unity.Server/Managers/GuildStore.cs:227](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L227) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS GuildHallChoices`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("GuildHallChoices");
SELECT COUNT(*) FROM "GuildHallChoices";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
