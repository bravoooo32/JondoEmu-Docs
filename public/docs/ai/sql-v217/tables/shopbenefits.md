# ShopBenefits — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./shopbenefits.json) | [all static SQL references](../references/shopbenefits.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L43) — `Jondo.Wakfu.Server.Shop.ShopWallet.ShopWallet(string, bool, bool)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Account | INTEGER | no | 1 | — |
| Slots | INTEGER | no | — | 0 |
| Vault | INTEGER | no | — | 0 |
| Until | INTEGER | no | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Wakfu.Server/Shop/StoneMarket.cs:21](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/StoneMarket.cs#L21) — `Jondo.Wakfu.Server.Shop.ShopWallet.Benefits(long)` — `FROM ShopBenefits`
- WRITE — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:147](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L147) — `Jondo.Wakfu.Server.Shop.ShopWallet.Exchange(Jondo.Wakfu.Server.Shop.ShopRequest)` — `INSERT OR IGNORE INTO ShopBenefits`
- WRITE — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:150](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L150) — `Jondo.Wakfu.Server.Shop.ShopWallet.Exchange(Jondo.Wakfu.Server.Shop.ShopRequest)` — `UPDATE ShopBenefits`
- DDL — [Jondo.Wakfu.Server/Shop/ShopWallet.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Shop/ShopWallet.cs#L43) — `Jondo.Wakfu.Server.Shop.ShopWallet.ShopWallet(string, bool, bool)` — `CREATE TABLE IF NOT EXISTS ShopBenefits`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("ShopBenefits");
SELECT COUNT(*) FROM "ShopBenefits";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
