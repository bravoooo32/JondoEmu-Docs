# Dofus2OrdersLeft — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2ordersleft.json) | [all static SQL references](../references/dofus2ordersleft.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2AlignOrders.cs:48](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2AlignOrders.cs#L48) — `Jondo.Unity.Server.Dofus2.Dofus2AlignOrders.Connect()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| LeftAt | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2AlignOrders.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2AlignOrders.cs#L42) — `Jondo.Unity.Server.Dofus2.Dofus2AlignOrders.LeftAt(long)` — `FROM Dofus2OrdersLeft`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2AlignOrders.cs:28](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2AlignOrders.cs#L28) — `Jondo.Unity.Server.Dofus2.Dofus2AlignOrders.LeaveAsync(Jondo.Unity.Server.Dofus2.Dofus2Player)` — `INSERT OR REPLACE INTO Dofus2OrdersLeft`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2AlignOrders.cs:48](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2AlignOrders.cs#L48) — `Jondo.Unity.Server.Dofus2.Dofus2AlignOrders.Connect()` — `CREATE TABLE IF NOT EXISTS Dofus2OrdersLeft`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2OrdersLeft");
SELECT COUNT(*) FROM "Dofus2OrdersLeft";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
