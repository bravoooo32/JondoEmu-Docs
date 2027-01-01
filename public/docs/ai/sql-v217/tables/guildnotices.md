# GuildNotices — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./guildnotices.json) | [all static SQL references](../references/guildnotices.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildStore.cs:309](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L309) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| GuildId | INTEGER | yes | 1 | — |
| Kind | INTEGER | yes | 2 | — |
| Text | TEXT | yes | — | '' |
| WhenMs | INTEGER | yes | — | 0 |
| AuthorId | INTEGER | yes | — | 0 |
| AuthorName | TEXT | yes | — | '' |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_GuildNotices_1 (GuildId, Kind) UNIQUE

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Managers/GuildStore.cs:803](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L803) — `Jondo.Unity.Server.Managers.GuildStore.NoticeOf(long, Jondo.Unity.Server.Managers.GuildStore.NoticeKind)` — `FROM GuildNotices`
- WRITE — [Jondo.Unity.Server/Managers/GuildStore.cs:817](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L817) — `Jondo.Unity.Server.Managers.GuildStore.SetNotice(long, Jondo.Unity.Server.Managers.GuildStore.NoticeKind, string, long, string)` — `INSERT INTO GuildNotices`
- DDL — [Jondo.Unity.Server/Managers/GuildStore.cs:309](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L309) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS GuildNotices`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("GuildNotices");
SELECT COUNT(*) FROM "GuildNotices";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
