# WakfuShortcuts — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfushortcuts.json) | [all static SQL references](../references/wakfushortcuts.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Builds/ShortcutHandler.cs:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Builds/ShortcutHandler.cs#L23) — `Jondo.Wakfu.Server.Builds.SqliteShortcuts.SqliteShortcuts(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Character | INTEGER | yes | 1 | — |
| Place | INTEGER | yes | 2 | — |
| Kind | INTEGER | yes | — | — |
| Uid | INTEGER | yes | — | — |
| Id | INTEGER | yes | — | — |
| Picture | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuShortcuts_1 (Character, Place) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Wakfu.Server/Builds/ShortcutHandler.cs:30](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Builds/ShortcutHandler.cs#L30) — `Jondo.Wakfu.Server.Builds.SqliteShortcuts.Of(long)` — `FROM WakfuShortcuts`
- WRITE — [Jondo.Wakfu.Server/Builds/ShortcutHandler.cs:44](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Builds/ShortcutHandler.cs#L44) — `Jondo.Wakfu.Server.Builds.SqliteShortcuts.Change(long, System.Collections.Generic.IEnumerable<int>, System.Collections.Generic.IEnumerable<System.Collections.Generic.KeyValuePair<int, Jondo.Wakfu.Protocol.Messages.Shortcut>>)` — `DELETE FROM WakfuShortcuts`
- WRITE — [Jondo.Wakfu.Server/Builds/ShortcutHandler.cs:46](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Builds/ShortcutHandler.cs#L46) — `Jondo.Wakfu.Server.Builds.SqliteShortcuts.Change(long, System.Collections.Generic.IEnumerable<int>, System.Collections.Generic.IEnumerable<System.Collections.Generic.KeyValuePair<int, Jondo.Wakfu.Protocol.Messages.Shortcut>>)` — `INSERT OR REPLACE INTO WakfuShortcuts`
- DDL — [Jondo.Wakfu.Server/Builds/ShortcutHandler.cs:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Builds/ShortcutHandler.cs#L23) — `Jondo.Wakfu.Server.Builds.SqliteShortcuts.SqliteShortcuts(string)` — `CREATE TABLE IF NOT EXISTS WakfuShortcuts`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuShortcuts");
SELECT COUNT(*) FROM "WakfuShortcuts";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
