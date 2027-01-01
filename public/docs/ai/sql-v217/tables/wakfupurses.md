# WakfuPurses — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfupurses.json) | [all static SQL references](../references/wakfupurses.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Items/SqliteItems.cs:35](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Items/SqliteItems.cs#L35) — `Jondo.Wakfu.Server.Items.SqliteItems.SqliteItems(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | no | 1 | — |
| Kamas | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Wakfu.Server/Items/SqliteItems.cs:171](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Items/SqliteItems.cs#L171) — `Jondo.Wakfu.Server.Items.SqliteItems.Kamas(long)` — `FROM WakfuPurses`
- WRITE — [Jondo.Wakfu.Server/Items/SqliteItems.cs:119](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Items/SqliteItems.cs#L119) — `Jondo.Wakfu.Server.Items.SqliteItems.Move(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, long, long)` — `INSERT OR IGNORE INTO WakfuPurses`
- WRITE — [Jondo.Wakfu.Server/Items/SqliteItems.cs:121](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Items/SqliteItems.cs#L121) — `Jondo.Wakfu.Server.Items.SqliteItems.Move(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, long, long)` — `UPDATE WakfuPurses`
- WRITE — [Jondo.Wakfu.Server/Quests/Neutrality.cs:50](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Quests/Neutrality.cs#L50) — `Jondo.Wakfu.Server.Quests.SqliteQuests.Renounce(Jondo.Wakfu.Server.Characters.WakfuCharacter, long, long)` — `UPDATE WakfuPurses`
- DDL — [Jondo.Wakfu.Server/Items/SqliteItems.cs:35](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Items/SqliteItems.cs#L35) — `Jondo.Wakfu.Server.Items.SqliteItems.SqliteItems(string)` — `CREATE TABLE IF NOT EXISTS WakfuPurses`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuPurses");
SELECT COUNT(*) FROM "WakfuPurses";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
