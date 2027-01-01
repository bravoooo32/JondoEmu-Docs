# Dofus2Gifts — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2gifts.json) | [all static SQL references](../references/dofus2gifts.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2Gifts.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Gifts.cs#L19)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| Title | TEXT | yes | — | — |
| Text | TEXT | yes | — | — |
| Items | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Gifts.cs:47](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Gifts.cs#L47) — `Jondo.Unity.Server.Dofus2.Dofus2Gifts.Of(long)` — `FROM Dofus2Gifts`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Gifts.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Gifts.cs#L31) — `Jondo.Unity.Server.Dofus2.Dofus2Gifts.Offer(long, string, string, params (int Gid, int Quantity)[])` — `INSERT INTO Dofus2Gifts`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Gifts.cs:68](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Gifts.cs#L68) — `Jondo.Unity.Server.Dofus2.Dofus2Gifts.Take(long, int)` — `DELETE FROM Dofus2Gifts`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2Gifts.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Gifts.cs#L19) — `CREATE TABLE IF NOT EXISTS Dofus2Gifts`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Gifts");
SELECT COUNT(*) FROM "Dofus2Gifts";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
