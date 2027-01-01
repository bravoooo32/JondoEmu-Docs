# ShopGifts — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./shopgifts.json) | [all static SQL references](../references/shopgifts.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:41](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L41) — `Jondo.Wakfu.Server.Shop.ShopWallet.ShopWallet(string, bool, bool)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Account | INTEGER | yes | — | — |
| Offer | TEXT | yes | — | — |
| Item | INTEGER | yes | — | — |
| Quantity | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (7)
- READ — [Jondo.Wakfu.Server/Shop/ShopWallet.Gifts.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.Gifts.cs#L20) — `Jondo.Wakfu.Server.Shop.ShopWallet.GiftsOf(Jondo.Wakfu.Server.WakfuConnection)` — `FROM ShopGifts`
- READ — [Jondo.Wakfu.Server/Shop/ShopWallet.Gifts.cs:49](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.Gifts.cs#L49) — `Jondo.Wakfu.Server.Shop.ShopWallet.TakeGift(long, string, bool)` — `FROM ShopGifts`
- WRITE — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:168](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L168) — `Jondo.Wakfu.Server.Shop.ShopWallet.Exchange(Jondo.Wakfu.Server.Shop.ShopRequest)` — `INSERT INTO ShopGifts`
- WRITE — [Jondo.Wakfu.Server/Shop/ShopWallet.Gifts.cs:60](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.Gifts.cs#L60) — `Jondo.Wakfu.Server.Shop.ShopWallet.TakeGift(long, string, bool)` — `UPDATE ShopGifts`
- WRITE — [Jondo.Wakfu.Server/Shop/ShopWallet.Gifts.cs:60](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.Gifts.cs#L60) — `Jondo.Wakfu.Server.Shop.ShopWallet.TakeGift(long, string, bool)` — `DELETE FROM ShopGifts`
- DDL — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:41](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L41) — `Jondo.Wakfu.Server.Shop.ShopWallet.ShopWallet(string, bool, bool)` — `CREATE TABLE IF NOT EXISTS ShopGifts`
- INDEX — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L42) — `Jondo.Wakfu.Server.Shop.ShopWallet.ShopWallet(string, bool, bool)` — `CREATE INDEX IF NOT EXISTS ShopGiftsOf ON ShopGifts(Account)`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("ShopGifts");
SELECT COUNT(*) FROM "ShopGifts";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
