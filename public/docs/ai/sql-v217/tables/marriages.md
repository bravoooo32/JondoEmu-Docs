# Marriages — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./marriages.json) | [all static SQL references](../references/marriages.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Marriages.cs:14](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Marriages.cs#L14) — `Jondo.Unity.Server.Managers.Marriages.Initialize(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| FirstId | INTEGER | no | 1 | — |
| SecondId | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Marriages_1 (SecondId) UNIQUE

## Static SQL read/write/migration candidates (6)
- READ — [Jondo.Unity.Server/Managers/Marriages.cs:41](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Marriages.cs#L41) — `Jondo.Unity.Server.Managers.Marriages.SpouseOf(Microsoft.Data.Sqlite.SqliteConnection, long)` — `FROM Marriages`
- READ — [Jondo.Unity.Server/Managers/Marriages.cs:57](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Marriages.cs#L57) — `Jondo.Unity.Server.Managers.Marriages.Marry(Microsoft.Data.Sqlite.SqliteConnection, long, long)` — `FROM Marriages`
- WRITE — [Jondo.Unity.Server/Managers/Marriages.cs:22](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Marriages.cs#L22) — `Jondo.Unity.Server.Managers.Marriages.Initialize(Microsoft.Data.Sqlite.SqliteConnection)` — `DELETE FROM Marriages`
- WRITE — [Jondo.Unity.Server/Managers/Marriages.cs:54](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Marriages.cs#L54) — `Jondo.Unity.Server.Managers.Marriages.Marry(Microsoft.Data.Sqlite.SqliteConnection, long, long)` — `INSERT INTO Marriages`
- WRITE — [Jondo.Unity.Server/Managers/Marriages.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Marriages.cs#L71) — `Jondo.Unity.Server.Managers.Marriages.Divorce(Microsoft.Data.Sqlite.SqliteConnection, long, long, long)` — `DELETE FROM Marriages`
- DDL — [Jondo.Unity.Server/Managers/Marriages.cs:14](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Marriages.cs#L14) — `Jondo.Unity.Server.Managers.Marriages.Initialize(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS Marriages`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Marriages");
SELECT COUNT(*) FROM "Marriages";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
