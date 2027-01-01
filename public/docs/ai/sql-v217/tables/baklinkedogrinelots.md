# BakLinkedOgrineLots — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./baklinkedogrinelots.json) | [all static SQL references](../references/baklinkedogrinelots.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/BakOgrineLedger.cs:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakOgrineLedger.cs#L23) — `Jondo.Unity.Server.Managers.BakOgrineLedger.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| Remaining | INTEGER | yes | — | — |
| CreatedUtc | INTEGER | yes | — | — |
| ExpiresUtc | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (17)
- READ — [Jondo.Unity.Server/Managers/BakOgrineLedger.cs:50](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakOgrineLedger.cs#L50) — `Jondo.Unity.Server.Managers.BakOgrineLedger.EffectiveBalance(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, long, long)` — `FROM BakLinkedOgrineLots`
- READ — [Jondo.Unity.Server/Managers/BakOgrineLedger.cs:58](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakOgrineLedger.cs#L58) — `Jondo.Unity.Server.Managers.BakOgrineLedger.Linked(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, long)` — `FROM BakLinkedOgrineLots`
- READ — [Jondo.Unity.Server/Managers/BakOgrineLedger.cs:66](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakOgrineLedger.cs#L66) — `Jondo.Unity.Server.Managers.BakOgrineLedger.Expire(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, long)` — `FROM BakLinkedOgrineLots`
- WRITE — [Jondo.Unity.Server/Managers/BakOgrineLedger.cs:85](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakOgrineLedger.cs#L85) — `Jondo.Unity.Server.Managers.BakOgrineLedger.Expire(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, long)` — `DELETE FROM BakLinkedOgrineLots`
- WRITE — [Jondo.Unity.Server/Managers/BakOgrineLedger.cs:150](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakOgrineLedger.cs#L150) — `Jondo.Unity.Server.Managers.BakOgrineLedger.SpendForShop(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, long, long)` — `UPDATE BakLinkedOgrineLots`
- WRITE — [Jondo.Unity.Server/Managers/BakOgrineLedger.cs:187](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakOgrineLedger.cs#L187) — `Jondo.Unity.Server.Managers.BakOgrineLedger.Credit(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, long, long, bool)` — `INSERT INTO BakLinkedOgrineLots`
- DDL — [Jondo.Unity.Server/Managers/BakOgrineLedger.cs:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakOgrineLedger.cs#L23) — `Jondo.Unity.Server.Managers.BakOgrineLedger.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS BakLinkedOgrineLots`
- INDEX — [Jondo.Unity.Server/Managers/BakOgrineLedger.cs:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BakOgrineLedger.cs#L27) — `Jondo.Unity.Server.Managers.BakOgrineLedger.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE INDEX IF NOT EXISTS IX_BakLinkedOgrines_AccountExpiry ON BakLinkedOgrineLots(AccountId,ExpiresUtc)`
- READ — [Jondo.Unity.Tests/Economy/BakExchangeTests.cs:81](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/BakExchangeTests.cs#L81) — `Jondo.Unity.Tests.Economy.BakExchangeTests.Player_funded_bid_matching_deducts_escrow_exactly_once_and_credits_linked_ogrines()` (test source; not executed) — `FROM BakLinkedOgrineLots`
- READ — [Jondo.Unity.Tests/Economy/BakExchangeTests.cs:108](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/BakExchangeTests.cs#L108) — `Jondo.Unity.Tests.Economy.BakExchangeTests.Linked_ogrines_can_be_spent_in_shop_but_never_resold_and_expire_after_90_days()` (test source; not executed) — `FROM BakLinkedOgrineLots`
- READ — [Jondo.Unity.Tests/Economy/BakExchangeTests.cs:118](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/BakExchangeTests.cs#L118) — `Jondo.Unity.Tests.Economy.BakExchangeTests.Linked_ogrines_can_be_spent_in_shop_but_never_resold_and_expire_after_90_days()` (test source; not executed) — `FROM BakLinkedOgrineLots`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("BakLinkedOgrineLots");
SELECT COUNT(*) FROM "BakLinkedOgrineLots";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
