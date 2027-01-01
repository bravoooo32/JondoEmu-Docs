# WakfuGuilds — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfuguilds.json) | [all static SQL references](../references/wakfuguilds.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Social/Guild.cs:162](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Social/Guild.cs#L162) — `Jondo.Wakfu.Server.Social.SqliteGuilds.SqliteGuilds(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Data | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (5)
- READ — [Jondo.Wakfu.Server/Social/Guild.cs:169](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Social/Guild.cs#L169) — `Jondo.Wakfu.Server.Social.SqliteGuilds.All()` — `FROM WakfuGuilds`
- WRITE — [Jondo.Wakfu.Server/Social/Guild.cs:178](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Social/Guild.cs#L178) — `Jondo.Wakfu.Server.Social.SqliteGuilds.Save(Jondo.Wakfu.Server.Social.Guild)` — `INSERT OR REPLACE INTO WakfuGuilds`
- WRITE — [Jondo.Wakfu.Server/Social/Guild.cs:188](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Social/Guild.cs#L188) — `Jondo.Wakfu.Server.Social.SqliteGuilds.Transfer(Jondo.Wakfu.Server.Social.Guild, long, long)` — `UPDATE WakfuGuilds`
- WRITE — [Jondo.Wakfu.Server/Social/Guild.cs:198](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Social/Guild.cs#L198) — `Jondo.Wakfu.Server.Social.SqliteGuilds.Delete(long)` — `DELETE FROM WakfuGuilds`
- DDL — [Jondo.Wakfu.Server/Social/Guild.cs:162](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Social/Guild.cs#L162) — `Jondo.Wakfu.Server.Social.SqliteGuilds.SqliteGuilds(string)` — `CREATE TABLE IF NOT EXISTS WakfuGuilds`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuGuilds");
SELECT COUNT(*) FROM "WakfuGuilds";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
