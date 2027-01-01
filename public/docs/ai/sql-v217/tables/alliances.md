# Alliances — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./alliances.json) | [all static SQL references](../references/alliances.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/AllianceStore.cs:103](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L103) — `Jondo.Unity.Server.Managers.AllianceStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Uuid | TEXT | yes | — | — |
| Name | TEXT | yes | — | — |
| Tag | TEXT | yes | — | — |
| EmblemSymbol | INTEGER | yes | — | 0 |
| EmblemSymbolColor | INTEGER | yes | — | 0 |
| EmblemBackground | INTEGER | yes | — | 0 |
| EmblemBackgroundShape | INTEGER | yes | — | 0 |
| EmblemSymbolRgb | INTEGER | yes | — | 0 |
| CreatedUtcS | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Unity.Server/Managers/AllianceStore.cs:247](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L247) — `Jondo.Unity.Server.Managers.AllianceStore.One(string, string, object)` — `FROM Alliances`
- READ — [Jondo.Unity.Server/Managers/AllianceStore.cs:272](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L272) — `Jondo.Unity.Server.Managers.AllianceStore.All()` — `FROM Alliances`
- WRITE — [Jondo.Unity.Server/Managers/AllianceStore.cs:198](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L198) — `Jondo.Unity.Server.Managers.AllianceStore.Create(long, string, string, int, int, int, int, int)` — `INSERT INTO Alliances`
- WRITE — [Jondo.Unity.Server/Managers/AllianceStore.cs:429](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L429) — `Jondo.Unity.Server.Managers.AllianceStore.Dissolve(Microsoft.Data.Sqlite.SqliteConnection, long)` — `DELETE FROM Alliances`
- WRITE — [Jondo.Unity.Server/Managers/AllianceStore.cs:563](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L563) — `Jondo.Unity.Server.Managers.AllianceStore.Rename(long, string, string)` — `UPDATE Alliances`
- DDL — [Jondo.Unity.Server/Managers/AllianceStore.cs:103](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L103) — `Jondo.Unity.Server.Managers.AllianceStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS Alliances`
- INDEX — [Jondo.Unity.Server/Managers/AllianceStore.cs:115](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L115) — `Jondo.Unity.Server.Managers.AllianceStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE UNIQUE INDEX IF NOT EXISTS IdxAlliancesUuid ON Alliances (Uuid)`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Alliances");
SELECT COUNT(*) FROM "Alliances";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
