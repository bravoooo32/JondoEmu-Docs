# Dofus2BankKamas — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2bankkamas.json) | [all static SQL references](../references/dofus2bankkamas.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs:221](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs#L221)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | no | 1 | — |
| Kamas | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:82](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L82) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | no | 1 | — |
| Kamas | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (10)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Bank.cs:22](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Bank.cs#L22) — `FROM Dofus2BankKamas`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Bank.cs:29](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Bank.cs#L29) — `Jondo.Unity.Server.Dofus2.Dofus2Bank.Vault.Pay(long)` — `INSERT OR REPLACE INTO Dofus2BankKamas`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs:279](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs#L279) — `Jondo.Unity.Server.Dofus2.Dofus2WorldMove.Joining.Pay(long, long)` — `INSERT INTO Dofus2BankKamas`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs:221](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs#L221) — `CREATE TABLE IF NOT EXISTS Dofus2BankKamas`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs:166](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs#L166) — `Jondo.Unity.Tests.Dofus2.Dofus2CommerceTests.Dispose()` (test source; not executed) — `DELETE FROM Dofus2BankKamas`
- READ — [Jondo.Unity.Tests/Dofus2/Dofus2EstatesFlowTests.cs:389](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2EstatesFlowTests.cs#L389) — `Jondo.Unity.Tests.Dofus2.Dofus2EstatesFlowTests.Banked(long)` (test source; not executed) — `FROM Dofus2BankKamas`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:82](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L82) (test source; not executed) — `CREATE TABLE Dofus2BankKamas`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2BankKamas");
SELECT COUNT(*) FROM "Dofus2BankKamas";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
