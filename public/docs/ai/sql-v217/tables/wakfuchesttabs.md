# WakfuChestTabs — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfuchesttabs.json) | [all static SQL references](../references/wakfuchesttabs.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Items/AccountChest.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Items/AccountChest.cs#L32) — `Jondo.Wakfu.Server.Items.SqliteChests.SqliteChests(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Account | INTEGER | yes | 1 | — |
| Tab | TEXT | yes | 2 | — |
| Place | INTEGER | yes | — | — |
| Name | TEXT | no | — | — |
| Colour | TEXT | no | — | — |
| Icon | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuChestTabs_1 (Account, Tab) UNIQUE

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Wakfu.Server/Items/AccountChest.cs:40](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Items/AccountChest.cs#L40) — `Jondo.Wakfu.Server.Items.SqliteChests.Of(long)` — `FROM WakfuChestTabs`
- WRITE — [Jondo.Wakfu.Server/Items/AccountChest.cs:58](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Items/AccountChest.cs#L58) — `Jondo.Wakfu.Server.Items.SqliteChests.Save(long, params System.Collections.Generic.IReadOnlyList<Jondo.Wakfu.Server.Items.ChestTab>)` — `INSERT OR REPLACE INTO WakfuChestTabs`
- DDL — [Jondo.Wakfu.Server/Items/AccountChest.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Items/AccountChest.cs#L32) — `Jondo.Wakfu.Server.Items.SqliteChests.SqliteChests(string)` — `CREATE TABLE IF NOT EXISTS WakfuChestTabs`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuChestTabs");
SELECT COUNT(*) FROM "WakfuChestTabs";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
