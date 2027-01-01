# WakfuCraftFees — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfucraftfees.json) | [all static SQL references](../references/wakfucraftfees.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Crafts/SqliteCrafts.cs:36](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Crafts/SqliteCrafts.cs#L36) — `Jondo.Wakfu.Server.Crafts.SqliteCrafts.SqliteCrafts(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Account | INTEGER | no | 1 | — |
| Fees | BLOB | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Wakfu.Server/Crafts/SqliteCrafts.cs:96](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Crafts/SqliteCrafts.cs#L96) — `Jondo.Wakfu.Server.Crafts.SqliteCrafts.FeesOf(long)` — `FROM WakfuCraftFees`
- WRITE — [Jondo.Wakfu.Server/Crafts/SqliteCrafts.cs:105](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Crafts/SqliteCrafts.cs#L105) — `Jondo.Wakfu.Server.Crafts.SqliteCrafts.SetFees(long, Jondo.Wakfu.Protocol.Messages.CraftFees)` — `INSERT OR REPLACE INTO WakfuCraftFees`
- DDL — [Jondo.Wakfu.Server/Crafts/SqliteCrafts.cs:36](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Crafts/SqliteCrafts.cs#L36) — `Jondo.Wakfu.Server.Crafts.SqliteCrafts.SqliteCrafts(string)` — `CREATE TABLE IF NOT EXISTS WakfuCraftFees`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuCraftFees");
SELECT COUNT(*) FROM "WakfuCraftFees";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
