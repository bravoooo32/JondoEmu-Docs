# ShopSeeds — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./shopseeds.json) | [all static SQL references](../references/shopseeds.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L39) — `Jondo.Wakfu.Server.Shop.ShopWallet.ShopWallet(string, bool, bool)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Account | INTEGER | yes | 1 | — |
| Ticket | TEXT | yes | 2 | — |
| UsedBy | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_ShopSeeds_1 (Account, Ticket) UNIQUE

### Test fixture
- CREATE — [Jondo.Wakfu.Tests/AscensionTests.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Tests/AscensionTests.cs#L39) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Account | INTEGER | no | — | — |
| Ticket | TEXT | no | — | — |
| UsedBy | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (12)
- READ — [Jondo.Wakfu.Server/Shop/Ascension.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/Ascension.cs#L34) — `Jondo.Wakfu.Server.Shop.ShopWallet.ConsumeSeed(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, long, long)` — `FROM ShopSeeds`
- READ — [Jondo.Wakfu.Server/Shop/Ascension.cs:64](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/Ascension.cs#L64) — `Jondo.Wakfu.Server.Shop.ShopWallet.ClaimedSeeds(Microsoft.Data.Sqlite.SqliteConnection, long)` — `FROM ShopSeeds`
- READ — [Jondo.Wakfu.Server/Shop/Ascension.cs:79](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/Ascension.cs#L79) — `Jondo.Wakfu.Server.Shop.ShopWallet.PendingSeeds(Jondo.Wakfu.Server.WakfuConnection)` — `FROM ShopSeeds`
- WRITE — [Jondo.Wakfu.Server/Shop/Ascension.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/Ascension.cs#L33) — `Jondo.Wakfu.Server.Shop.ShopWallet.ConsumeSeed(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, long, long)` — `UPDATE ShopSeeds`
- WRITE — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:160](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L160) — `Jondo.Wakfu.Server.Shop.ShopWallet.Exchange(Jondo.Wakfu.Server.Shop.ShopRequest)` — `INSERT INTO ShopSeeds`
- DDL — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L39) — `Jondo.Wakfu.Server.Shop.ShopWallet.ShopWallet(string, bool, bool)` — `CREATE TABLE IF NOT EXISTS ShopSeeds`
- DDL — [Jondo.Wakfu.Tests/AscensionTests.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Tests/AscensionTests.cs#L39) (test source; not executed) — `CREATE TABLE ShopSeeds`
- WRITE — [Jondo.Wakfu.Tests/AscensionTests.cs:40](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Tests/AscensionTests.cs#L40) (test source; not executed) — `INSERT INTO ShopSeeds`
- READ — [Jondo.Wakfu.Tests/AscensionTests.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Tests/AscensionTests.cs#L42) (test source; not executed) — `FROM ShopSeeds`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("ShopSeeds");
SELECT COUNT(*) FROM "ShopSeeds";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
