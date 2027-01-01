# GuildRaids — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./guildraids.json) | [all static SQL references](../references/guildraids.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildRaidBoard.cs:620](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidBoard.cs#L620) — `Jondo.Unity.Server.Managers.GuildRaidStore.Open()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Uuid | TEXT | no | 1 | — |
| GuildId | INTEGER | yes | — | — |
| RaidId | INTEGER | yes | — | — |
| BuyerId | INTEGER | yes | — | — |
| BoughtUtcMs | INTEGER | yes | — | — |
| State | INTEGER | yes | — | — |
| NoteText | TEXT | yes | — | '' |
| NoteAuthorId | INTEGER | yes | — | 0 |
| NoteAuthorName | TEXT | yes | — | '' |
| NoteUtcMs | INTEGER | yes | — | 0 |
| Score | INTEGER | yes | — | 0 |
| FinishedUtcMs | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_GuildRaids_1 (Uuid) UNIQUE

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Managers/GuildRaidBoard.cs:662](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidBoard.cs#L662) — `Jondo.Unity.Server.Managers.GuildRaidStore.LoadAll()` — `FROM GuildRaids`
- WRITE — [Jondo.Unity.Server/Managers/GuildRaidBoard.cs:730](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidBoard.cs#L730) — `Jondo.Unity.Server.Managers.GuildRaidStore.Save(Jondo.Unity.Server.Managers.GuildRaidBoard.Raid)` — `INSERT INTO GuildRaids`
- DDL — [Jondo.Unity.Server/Managers/GuildRaidBoard.cs:620](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidBoard.cs#L620) — `Jondo.Unity.Server.Managers.GuildRaidStore.Open()` — `CREATE TABLE IF NOT EXISTS GuildRaids`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("GuildRaids");
SELECT COUNT(*) FROM "GuildRaids";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
