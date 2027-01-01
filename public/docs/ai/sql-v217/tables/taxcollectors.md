# TaxCollectors — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./taxcollectors.json) | [all static SQL references](../references/taxcollectors.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/TaxCollectorStore.cs:62](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TaxCollectorStore.cs#L62) — `Jondo.Unity.Server.Managers.TaxCollectorStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Uuid | TEXT | yes | — | — |
| AllianceId | INTEGER | yes | — | — |
| OwnerId | INTEGER | yes | — | — |
| OwnerName | TEXT | yes | — | '' |
| MapId | INTEGER | yes | — | — |
| SubAreaId | INTEGER | yes | — | 0 |
| CellId | INTEGER | yes | — | 0 |
| Direction | INTEGER | yes | — | 1 |
| FirstNameId | INTEGER | yes | — | 0 |
| LastNameId | INTEGER | yes | — | 0 |
| PlacedUtcS | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (6)
- READ — [Jondo.Unity.Server/Managers/TaxCollectorStore.cs:146](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TaxCollectorStore.cs#L146) — `Jondo.Unity.Server.Managers.TaxCollectorStore.ByMap.get` — `FROM TaxCollectors`
- WRITE — [Jondo.Unity.Server/Managers/TaxCollectorStore.cs:189](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TaxCollectorStore.cs#L189) — `Jondo.Unity.Server.Managers.TaxCollectorStore.Place(long, long, string, long, int, int, int, int, int)` — `INSERT INTO TaxCollectors`
- WRITE — [Jondo.Unity.Server/Managers/TaxCollectorStore.cs:287](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TaxCollectorStore.cs#L287) — `Jondo.Unity.Server.Managers.TaxCollectorStore.Delete(Jondo.Unity.Server.Managers.TaxCollectorStore.TaxCollector)` — `DELETE FROM TaxCollectors`
- DDL — [Jondo.Unity.Server/Managers/TaxCollectorStore.cs:62](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TaxCollectorStore.cs#L62) — `Jondo.Unity.Server.Managers.TaxCollectorStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS TaxCollectors`
- INDEX — [Jondo.Unity.Server/Managers/TaxCollectorStore.cs:76](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TaxCollectorStore.cs#L76) — `Jondo.Unity.Server.Managers.TaxCollectorStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE UNIQUE INDEX IF NOT EXISTS IdxTaxCollectorsMap ON TaxCollectors (MapId)`
- INDEX — [Jondo.Unity.Server/Managers/TaxCollectorStore.cs:77](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TaxCollectorStore.cs#L77) — `Jondo.Unity.Server.Managers.TaxCollectorStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE UNIQUE INDEX IF NOT EXISTS IdxTaxCollectorsUuid ON TaxCollectors (Uuid)`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("TaxCollectors");
SELECT COUNT(*) FROM "TaxCollectors";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
