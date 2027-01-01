# TaxCollectorItems — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./taxcollectoritems.json) | [all static SQL references](../references/taxcollectoritems.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/TaxCollectorStore.cs:78](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TaxCollectorStore.cs#L78) — `Jondo.Unity.Server.Managers.TaxCollectorStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| TaxCollectorId | INTEGER | yes | 1 | — |
| ItemId | INTEGER | yes | 2 | — |
| Quantity | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_TaxCollectorItems_1 (TaxCollectorId, ItemId) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/TaxCollectorStore.cs:317](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TaxCollectorStore.cs#L317) — `Jondo.Unity.Server.Managers.TaxCollectorStore.Items(Jondo.Unity.Server.Managers.TaxCollectorStore.TaxCollector)` — `FROM TaxCollectorItems`
- WRITE — [Jondo.Unity.Server/Managers/TaxCollectorStore.cs:288](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TaxCollectorStore.cs#L288) — `Jondo.Unity.Server.Managers.TaxCollectorStore.Delete(Jondo.Unity.Server.Managers.TaxCollectorStore.TaxCollector)` — `DELETE FROM TaxCollectorItems`
- WRITE — [Jondo.Unity.Server/Managers/TaxCollectorStore.cs:302](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TaxCollectorStore.cs#L302) — `Jondo.Unity.Server.Managers.TaxCollectorStore.AddItem(Jondo.Unity.Server.Managers.TaxCollectorStore.TaxCollector, int, int)` — `INSERT INTO TaxCollectorItems`
- DDL — [Jondo.Unity.Server/Managers/TaxCollectorStore.cs:78](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TaxCollectorStore.cs#L78) — `Jondo.Unity.Server.Managers.TaxCollectorStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS TaxCollectorItems`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("TaxCollectorItems");
SELECT COUNT(*) FROM "TaxCollectorItems";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
