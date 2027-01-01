# ShopGiftCodeClaims — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./shopgiftcodeclaims.json) | [all static SQL references](../references/shopgiftcodeclaims.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs:65](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs#L65) — `Jondo.Unity.Server.Managers.ShopGiftCodeStore.EnsureSchema()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Digest | TEXT | yes | 1 | — |
| AccountId | INTEGER | yes | 2 | — |
| GiftId | INTEGER | yes | — | — |
| ClaimedUtc | INTEGER | yes | — | — |

Foreign keys: Digest → ShopGiftCodes.Digest (NO ACTION)

Indexes: sqlite_autoindex_ShopGiftCodeClaims_1 (Digest, AccountId) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs:153](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs#L153) — `Jondo.Unity.Server.Managers.ShopGiftCodeStore.Redeem(long, string?)` — `FROM ShopGiftCodeClaims`
- WRITE — [Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs:189](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs#L189) — `Jondo.Unity.Server.Managers.ShopGiftCodeStore.Redeem(long, string?)` — `INSERT INTO ShopGiftCodeClaims`
- DDL — [Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs:65](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs#L65) — `Jondo.Unity.Server.Managers.ShopGiftCodeStore.EnsureSchema()` — `CREATE TABLE IF NOT EXISTS ShopGiftCodeClaims`
- INDEX — [Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs:69](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ShopGiftCodeStore.cs#L69) — `Jondo.Unity.Server.Managers.ShopGiftCodeStore.EnsureSchema()` — `CREATE INDEX IF NOT EXISTS IX_ShopGiftCodeClaims_Account ON ShopGiftCodeClaims(AccountId)`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("ShopGiftCodeClaims");
SELECT COUNT(*) FROM "ShopGiftCodeClaims";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
