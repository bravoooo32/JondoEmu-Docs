# ShopBalances — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./shopbalances.json) | [all static SQL references](../references/shopbalances.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:44](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L44) — `Jondo.Wakfu.Server.Shop.ShopWallet.ShopWallet(string, bool, bool)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Account | INTEGER | no | 1 | — |
| Amount | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (6)
- READ — [Jondo.Wakfu.Server/Shop/Ascension.cs:110](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/Ascension.cs#L110) — `Jondo.Wakfu.Server.Shop.ShopWallet.Stock(long)` — `FROM ShopBalances`
- READ — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:111](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L111) — `Jondo.Wakfu.Server.Shop.ShopWallet.Exchange(Jondo.Wakfu.Server.Shop.ShopRequest)` — `FROM ShopBalances`
- WRITE — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:77](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L77) — `Jondo.Wakfu.Server.Shop.ShopWallet.Credit(long, int)` — `INSERT INTO ShopBalances`
- WRITE — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:136](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L136) — `Jondo.Wakfu.Server.Shop.ShopWallet.Exchange(Jondo.Wakfu.Server.Shop.ShopRequest)` — `INSERT INTO ShopBalances`
- WRITE — [Jondo.Wakfu.Server/Shop/StoneMarket.cs:118](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/StoneMarket.cs#L118) — `Jondo.Wakfu.Server.Shop.ShopWallet.Purchase(long, long, long)` — `INSERT INTO ShopBalances`
- DDL — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:44](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L44) — `Jondo.Wakfu.Server.Shop.ShopWallet.ShopWallet(string, bool, bool)` — `CREATE TABLE IF NOT EXISTS ShopBalances`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("ShopBalances");
SELECT COUNT(*) FROM "ShopBalances";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
