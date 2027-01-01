# ShopStones — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./shopstones.json) | [all static SQL references](../references/shopstones.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:36](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L36) — `Jondo.Wakfu.Server.Shop.ShopWallet.ShopWallet(string, bool, bool)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Owner | INTEGER | yes | — | — |
| Created | INTEGER | no | — | unixepoch() |
| Price | INTEGER | no | — | — |
| Listed | INTEGER | no | — | — |
| Buyer | INTEGER | no | — | — |
| Sold | INTEGER | no | — | — |
| Quantity | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Wakfu.Server/Shop/StoneMarket.cs:48](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/StoneMarket.cs#L48) — `Jondo.Wakfu.Server.Shop.ShopWallet.Stones(Jondo.Wakfu.Server.Shop.ShopWallet.Session, Jondo.Wakfu.Server.Shop.StoneQuery)` — `FROM ShopStones`
- READ — [Jondo.Wakfu.Server/Shop/StoneMarket.cs:67](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/StoneMarket.cs#L67) — `Average(int)` — `FROM ShopStones`
- WRITE — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:156](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L156) — `Jondo.Wakfu.Server.Shop.ShopWallet.Exchange(Jondo.Wakfu.Server.Shop.ShopRequest)` — `INSERT INTO ShopStones`
- WRITE — [Jondo.Wakfu.Server/Shop/StoneMarket.cs:40](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/StoneMarket.cs#L40) — `Jondo.Wakfu.Server.Shop.ShopWallet.Stones(Jondo.Wakfu.Server.Shop.ShopWallet.Session, Jondo.Wakfu.Server.Shop.StoneQuery)` — `UPDATE ShopStones`
- WRITE — [Jondo.Wakfu.Server/Shop/StoneMarket.cs:41](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/StoneMarket.cs#L41) — `Jondo.Wakfu.Server.Shop.ShopWallet.Stones(Jondo.Wakfu.Server.Shop.ShopWallet.Session, Jondo.Wakfu.Server.Shop.StoneQuery)` — `UPDATE ShopStones`
- DDL — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:36](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L36) — `Jondo.Wakfu.Server.Shop.ShopWallet.ShopWallet(string, bool, bool)` — `CREATE TABLE IF NOT EXISTS ShopStones`
- INDEX — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L38) — `Jondo.Wakfu.Server.Shop.ShopWallet.ShopWallet(string, bool, bool)` — `CREATE INDEX IF NOT EXISTS ShopStonesPrice ON ShopStones(Price,Id)`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("ShopStones");
SELECT COUNT(*) FROM "ShopStones";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
