# AccountCosmetics — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./accountcosmetics.json) | [all static SQL references](../references/accountcosmetics.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/CosmeticCollection.cs:149](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CosmeticCollection.cs#L149) — `Jondo.Unity.Server.Managers.CosmeticCollection.EnsureTable()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | yes | — | — |
| Uid | INTEGER | yes | 1 | — |
| Gid | INTEGER | yes | — | — |
| Quantity | INTEGER | yes | — | — |
| Effects | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (7)
- READ — [Jondo.Unity.Server/Managers/CosmeticCollection.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CosmeticCollection.cs#L55) — `Jondo.Unity.Server.Managers.CosmeticCollection.Of(long)` — `FROM AccountCosmetics`
- READ — [Jondo.Unity.Server/Managers/CosmeticCollection.cs:155](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CosmeticCollection.cs#L155) — `Jondo.Unity.Server.Managers.CosmeticCollection.EnsureTable()` — `FROM AccountCosmetics`
- WRITE — [Jondo.Unity.Server/Managers/CosmeticCollection.cs:85](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CosmeticCollection.cs#L85) — `Jondo.Unity.Server.Managers.CosmeticCollection.Add(long, int, string)` — `INSERT INTO AccountCosmetics`
- WRITE — [Jondo.Unity.Server/Managers/CosmeticCollection.cs:111](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CosmeticCollection.cs#L111) — `Jondo.Unity.Server.Managers.CosmeticCollection.Take(long, int)` — `DELETE FROM AccountCosmetics`
- WRITE — [Jondo.Unity.Server/Managers/CosmeticCollection.cs:131](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CosmeticCollection.cs#L131) — `Jondo.Unity.Server.Managers.CosmeticCollection.Forget(long)` — `DELETE FROM AccountCosmetics`
- DDL — [Jondo.Unity.Server/Managers/CosmeticCollection.cs:149](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CosmeticCollection.cs#L149) — `Jondo.Unity.Server.Managers.CosmeticCollection.EnsureTable()` — `CREATE TABLE IF NOT EXISTS AccountCosmetics`
- INDEX — [Jondo.Unity.Server/Managers/CosmeticCollection.cs:152](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CosmeticCollection.cs#L152) — `Jondo.Unity.Server.Managers.CosmeticCollection.EnsureTable()` — `CREATE INDEX IF NOT EXISTS IX_AccountCosmetics_Account ON AccountCosmetics (AccountId)`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AccountCosmetics");
SELECT COUNT(*) FROM "AccountCosmetics";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
