# TaxCollectorAbsences — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./taxcollectorabsences.json) | [all static SQL references](../references/taxcollectorabsences.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/TaxCollectorStore.cs:96](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TaxCollectorStore.cs#L96) — `Jondo.Unity.Server.Managers.TaxCollectorStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| OwnerId | INTEGER | yes | — | — |
| Kind | INTEGER | yes | — | — |
| FirstNameId | INTEGER | yes | — | 0 |
| LastNameId | INTEGER | yes | — | 0 |
| MapId | INTEGER | yes | — | 0 |
| SubAreaId | INTEGER | yes | — | 0 |
| WhoId | INTEGER | yes | — | 0 |
| WhoName | TEXT | yes | — | '' |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (5)
- READ — [Jondo.Unity.Server/Managers/TaxCollectorStore.cs:433](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TaxCollectorStore.cs#L433) — `Jondo.Unity.Server.Managers.TaxCollectorStore.TakeAbsences(long)` — `FROM TaxCollectorAbsences`
- WRITE — [Jondo.Unity.Server/Managers/TaxCollectorStore.cs:413](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TaxCollectorStore.cs#L413) — `Jondo.Unity.Server.Managers.TaxCollectorStore.RecordAbsence(long, Jondo.Unity.Server.Managers.TaxCollectorStore.Absence)` — `INSERT INTO TaxCollectorAbsences`
- WRITE — [Jondo.Unity.Server/Managers/TaxCollectorStore.cs:446](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TaxCollectorStore.cs#L446) — `Jondo.Unity.Server.Managers.TaxCollectorStore.TakeAbsences(long)` — `DELETE FROM TaxCollectorAbsences`
- DDL — [Jondo.Unity.Server/Managers/TaxCollectorStore.cs:96](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TaxCollectorStore.cs#L96) — `Jondo.Unity.Server.Managers.TaxCollectorStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS TaxCollectorAbsences`
- INDEX — [Jondo.Unity.Server/Managers/TaxCollectorStore.cs:107](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TaxCollectorStore.cs#L107) — `Jondo.Unity.Server.Managers.TaxCollectorStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE INDEX IF NOT EXISTS IdxTaxCollectorAbsencesOwner ON TaxCollectorAbsences (OwnerId)`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("TaxCollectorAbsences");
SELECT COUNT(*) FROM "TaxCollectorAbsences";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
