# WakfuDeals — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfudeals.json) | [all static SQL references](../references/wakfudeals.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Trade/Deals.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Trade/Deals.cs#L59) — `Jondo.Wakfu.Server.Trade.SqliteDeals.SqliteDeals(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Uid | INTEGER | no | 1 | — |
| Kind | TEXT | yes | — | — |
| Data | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (5)
- READ — [Jondo.Wakfu.Server/Trade/Deals.cs:67](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Trade/Deals.cs#L67) — `Jondo.Wakfu.Server.Trade.SqliteDeals.All()` — `FROM WakfuDeals`
- READ — [Jondo.Wakfu.Server/Trade/Deals.cs:97](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Trade/Deals.cs#L97) — `Jondo.Wakfu.Server.Trade.SqliteDeals.Settle(long, long, System.Collections.Generic.IReadOnlyList<Jondo.Wakfu.Server.Items.OwnedItem>, System.Collections.Generic.IReadOnlyList<Jondo.Wakfu.Server.Items.OwnedItem>, System.Collections.Generic.IReadOnlyList<Jondo.Wakfu.Server.Trade.Deal>, System.Collections.Generic.IReadOnlyList<Jondo.Wakfu.Server.Trade.Deal>)` — `FROM WakfuDeals`
- READ — [Jondo.Wakfu.Server/Trade/Deals.cs:112](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Trade/Deals.cs#L112) — `Jondo.Wakfu.Server.Trade.SqliteDeals.Settle(long, long, System.Collections.Generic.IReadOnlyList<Jondo.Wakfu.Server.Items.OwnedItem>, System.Collections.Generic.IReadOnlyList<Jondo.Wakfu.Server.Items.OwnedItem>, System.Collections.Generic.IReadOnlyList<Jondo.Wakfu.Server.Trade.Deal>, System.Collections.Generic.IReadOnlyList<Jondo.Wakfu.Server.Trade.Deal>)` — `FROM WakfuDeals`
- WRITE — [Jondo.Wakfu.Server/Trade/Deals.cs:128](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Trade/Deals.cs#L128) — `Jondo.Wakfu.Server.Trade.SqliteDeals.Write(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, System.Collections.Generic.IReadOnlyList<Jondo.Wakfu.Server.Trade.Deal>)` — `INSERT OR REPLACE INTO WakfuDeals`
- DDL — [Jondo.Wakfu.Server/Trade/Deals.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Trade/Deals.cs#L59) — `Jondo.Wakfu.Server.Trade.SqliteDeals.SqliteDeals(string)` — `CREATE TABLE IF NOT EXISTS WakfuDeals`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuDeals");
SELECT COUNT(*) FROM "WakfuDeals";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
