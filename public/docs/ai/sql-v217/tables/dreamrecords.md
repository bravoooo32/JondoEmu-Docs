# DreamRecords — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dreamrecords.json) | [all static SQL references](../references/dreamrecords.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Ladders.cs:236](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Ladders.cs#L236) — `Jondo.Unity.Server.Managers.Ladders.Open()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Dreamer | INTEGER | yes | — | — |
| Intensity | INTEGER | yes | — | — |
| Waves | INTEGER | yes | — | — |
| Turn | INTEGER | yes | — | — |
| DoneMs | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (5)
- READ — [Jondo.Unity.Server/Managers/Ladders.cs:208](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Ladders.cs#L208) — `Jondo.Unity.Server.Managers.Ladders.AllDreamRecords()` — `FROM DreamRecords`
- READ — [Jondo.Unity.Server/Managers/Ladders.cs:219](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Ladders.cs#L219) — `Jondo.Unity.Server.Managers.Ladders.ReadDream(Microsoft.Data.Sqlite.SqliteConnection, long)` — `FROM DreamRecords`
- WRITE — [Jondo.Unity.Server/Managers/Ladders.cs:163](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Ladders.cs#L163) — `Jondo.Unity.Server.Managers.Ladders.RecordDream(System.Collections.Generic.IEnumerable<Jondo.Unity.Server.Managers.Ladders.DreamRecord>)` — `INSERT OR REPLACE INTO DreamRecords`
- WRITE — [Jondo.Unity.Server/Managers/Ladders.cs:195](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Ladders.cs#L195) — `Jondo.Unity.Server.Managers.Ladders.EraseDream(long)` — `DELETE FROM DreamRecords`
- DDL — [Jondo.Unity.Server/Managers/Ladders.cs:236](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Ladders.cs#L236) — `Jondo.Unity.Server.Managers.Ladders.Open()` — `CREATE TABLE IF NOT EXISTS DreamRecords`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("DreamRecords");
SELECT COUNT(*) FROM "DreamRecords";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
