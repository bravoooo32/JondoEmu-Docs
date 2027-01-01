# ShopReceipts — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./shopreceipts.json) | [all static SQL references](../references/shopreceipts.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:45](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L45) — `Jondo.Wakfu.Server.Shop.ShopWallet.ShopWallet(string, bool, bool)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Account | INTEGER | no | 1 | — |
| Ticket | TEXT | no | 2 | — |
| Offer | TEXT | no | — | — |
| Character | INTEGER | no | — | — |
| Price | INTEGER | no | — | — |
| Created | INTEGER | no | — | unixepoch() |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_ShopReceipts_1 (Account, Ticket) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:117](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L117) — `Jondo.Wakfu.Server.Shop.ShopWallet.Exchange(Jondo.Wakfu.Server.Shop.ShopRequest)` — `FROM ShopReceipts`
- WRITE — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:125](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L125) — `Jondo.Wakfu.Server.Shop.ShopWallet.Exchange(Jondo.Wakfu.Server.Shop.ShopRequest)` — `INSERT INTO ShopReceipts`
- DDL — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:45](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L45) — `Jondo.Wakfu.Server.Shop.ShopWallet.ShopWallet(string, bool, bool)` — `CREATE TABLE IF NOT EXISTS ShopReceipts`
- INDEX — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:47](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L47) — `Jondo.Wakfu.Server.Shop.ShopWallet.ShopWallet(string, bool, bool)` — `CREATE UNIQUE INDEX IF NOT EXISTS FreeClaims ON ShopReceipts(Account,Offer)`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("ShopReceipts");
SELECT COUNT(*) FROM "ShopReceipts";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
