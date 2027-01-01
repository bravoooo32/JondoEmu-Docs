# CharacterStatistics — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characterstatistics.json) | [all static SQL references](../references/characterstatistics.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/CharacterStatistics.cs:176](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterStatistics.cs#L176) — `Jondo.Unity.Server.Managers.CharacterStatistics.EnsureTable()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| Kind | TEXT | yes | 2 | — |
| Key | INTEGER | yes | 3 | — |
| Value | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterStatistics_1 (CharacterId, Kind, Key) UNIQUE

## Static SQL read/write/migration candidates (7)
- READ — [Jondo.Unity.Server/Managers/CharacterStatistics.cs:89](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterStatistics.cs#L89) — `Jondo.Unity.Server.Managers.CharacterStatistics.Of(long)` — `FROM CharacterStatistics`
- READ — [Jondo.Unity.Server/Managers/CharacterStatistics.cs:159](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterStatistics.cs#L159) — `Jondo.Unity.Server.Managers.CharacterStatistics.RunOfWins(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, bool)` — `FROM CharacterStatistics`
- WRITE — [Jondo.Unity.Server/Managers/CharacterStatistics.cs:142](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterStatistics.cs#L142) — `Jondo.Unity.Server.Managers.CharacterStatistics.Upsert(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, Jondo.Unity.Server.Managers.CharacterStatistics.Change)` — `INSERT INTO CharacterStatistics`
- WRITE — [Jondo.Unity.Server/Managers/CharacterStatistics.cs:158](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterStatistics.cs#L158) — `Jondo.Unity.Server.Managers.CharacterStatistics.RunOfWins(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, bool)` — `INSERT INTO CharacterStatistics`
- WRITE — [Jondo.Unity.Server/Managers/CharacterStatistics.cs:162](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterStatistics.cs#L162) — `Jondo.Unity.Server.Managers.CharacterStatistics.RunOfWins(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, bool)` — `DELETE FROM CharacterStatistics`
- DDL — [Jondo.Unity.Server/Managers/CharacterStatistics.cs:176](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterStatistics.cs#L176) — `Jondo.Unity.Server.Managers.CharacterStatistics.EnsureTable()` — `CREATE TABLE IF NOT EXISTS CharacterStatistics`
- WRITE — [Jondo.Unity.Tests/Combat/CharacterStatisticsTests.cs:35](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/CharacterStatisticsTests.cs#L35) — `Jondo.Unity.Tests.Combat.CharacterStatisticsTests.Clean()` (test source; not executed) — `DELETE FROM CharacterStatistics`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterStatistics");
SELECT COUNT(*) FROM "CharacterStatistics";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
