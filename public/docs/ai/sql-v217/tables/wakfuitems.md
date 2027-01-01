# WakfuItems — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfuitems.json) | [all static SQL references](../references/wakfuitems.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Items/SqliteItems.cs:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Items/SqliteItems.cs#L23) — `Jondo.Wakfu.Server.Items.SqliteItems.SqliteItems(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Uid | INTEGER | no | 1 | — |
| Owner | INTEGER | yes | — | — |
| Kind | INTEGER | yes | — | — |
| Quantity | INTEGER | yes | — | — |
| Bag | INTEGER | yes | — | — |
| Place | INTEGER | yes | — | — |
| Damage | INTEGER | yes | — | — |
| Resistance | INTEGER | yes | — | — |
| Sockets | TEXT | yes | — | — |
| Locked | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (13)
- READ — [Jondo.Wakfu.Server/Items/SqliteItems.cs:47](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Items/SqliteItems.cs#L47) — `Jondo.Wakfu.Server.Items.SqliteItems.SqliteItems(string)` — `FROM WakfuItems`
- READ — [Jondo.Wakfu.Server/Items/SqliteItems.cs:61](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Items/SqliteItems.cs#L61) — `Jondo.Wakfu.Server.Items.SqliteItems.Read(long, bool)` — `FROM WakfuItems`
- READ — [Jondo.Wakfu.Server/Items/SqliteItems.cs:154](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Items/SqliteItems.cs#L154) — `Jondo.Wakfu.Server.Items.SqliteItems.Replace(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, System.Collections.Generic.IReadOnlyList<Jondo.Wakfu.Server.Items.OwnedItem>, System.Collections.Generic.IReadOnlyList<Jondo.Wakfu.Server.Items.OwnedItem>)` — `FROM WakfuItems`
- WRITE — [Jondo.Wakfu.Server/Items/SqliteItems.cs:89](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Items/SqliteItems.cs#L89) — `Jondo.Wakfu.Server.Items.SqliteItems.Save(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, System.Collections.Generic.IEnumerable<Jondo.Wakfu.Server.Items.OwnedItem>, System.Collections.Generic.IEnumerable<long>)` — `DELETE FROM WakfuItems`
- WRITE — [Jondo.Wakfu.Server/Items/SqliteItems.cs:92](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Items/SqliteItems.cs#L92) — `Jondo.Wakfu.Server.Items.SqliteItems.Save(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, System.Collections.Generic.IEnumerable<Jondo.Wakfu.Server.Items.OwnedItem>, System.Collections.Generic.IEnumerable<long>)` — `INSERT OR REPLACE INTO WakfuItems`
- WRITE — [Jondo.Wakfu.Server/Items/SqliteItems.cs:142](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Items/SqliteItems.cs#L142) — `Jondo.Wakfu.Server.Items.SqliteItems.Replace(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, System.Collections.Generic.IReadOnlyList<Jondo.Wakfu.Server.Items.OwnedItem>, System.Collections.Generic.IReadOnlyList<Jondo.Wakfu.Server.Items.OwnedItem>)` — `DELETE FROM WakfuItems`
- DDL — [Jondo.Wakfu.Server/Items/SqliteItems.cs:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Items/SqliteItems.cs#L23) — `Jondo.Wakfu.Server.Items.SqliteItems.SqliteItems(string)` — `CREATE TABLE IF NOT EXISTS WakfuItems`
- DDL — [Jondo.Wakfu.Server/Items/SqliteItems.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Items/SqliteItems.cs#L43) — `Jondo.Wakfu.Server.Items.SqliteItems.SqliteItems(string)` — `ALTER TABLE WakfuItems`
- MIGRATION — [Jondo.Wakfu.Server/Items/SqliteItems.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Items/SqliteItems.cs#L43) — `Jondo.Wakfu.Server.Items.SqliteItems.SqliteItems(string)` — `ADD COLUMN {later}`
- INDEX — [Jondo.Wakfu.Server/Items/SqliteItems.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Items/SqliteItems.cs#L34) — `Jondo.Wakfu.Server.Items.SqliteItems.SqliteItems(string)` — `CREATE INDEX IF NOT EXISTS WakfuItemsByOwner ON WakfuItems (Owner)`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuItems");
SELECT COUNT(*) FROM "WakfuItems";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
