# AccountShopSubscriptions — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./accountshopsubscriptions.json) | [all static SQL references](../references/accountshopsubscriptions.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/ShopStore.cs:56](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L56) — `Jondo.Unity.Server.Managers.ShopStore.EnsureSchema()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | no | 1 | — |
| EndUtc | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/ShopStore.cs:427](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L427) — `Jondo.Unity.Server.Managers.ShopStore.ExtendSubscription(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, int, System.DateTimeOffset, System.DateTimeOffset?)` — `FROM AccountShopSubscriptions`
- READ — [Jondo.Unity.Server/Managers/ShopStore.cs:450](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L450) — `Jondo.Unity.Server.Managers.ShopStore.SubscriptionEnd(long, string)` — `FROM AccountShopSubscriptions`
- WRITE — [Jondo.Unity.Server/Managers/ShopStore.cs:433](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L433) — `Jondo.Unity.Server.Managers.ShopStore.ExtendSubscription(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, int, System.DateTimeOffset, System.DateTimeOffset?)` — `INSERT INTO AccountShopSubscriptions`
- DDL — [Jondo.Unity.Server/Managers/ShopStore.cs:56](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopStore.cs#L56) — `Jondo.Unity.Server.Managers.ShopStore.EnsureSchema()` — `CREATE TABLE IF NOT EXISTS AccountShopSubscriptions`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AccountShopSubscriptions");
SELECT COUNT(*) FROM "AccountShopSubscriptions";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
