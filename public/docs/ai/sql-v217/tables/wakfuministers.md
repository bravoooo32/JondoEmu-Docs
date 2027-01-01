# WakfuMinisters — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfuministers.json) | [all static SQL references](../references/wakfuministers.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:109](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L109) — `Jondo.Wakfu.Server.Nations.SqliteNations.SqliteNations(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Nation | INTEGER | yes | 1 | — |
| Rank | INTEGER | yes | 2 | — |
| Character | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuMinisters_1 (Nation, Rank) UNIQUE

## Static SQL read/write/migration candidates (11)
- READ — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:197](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L197) — `Jondo.Wakfu.Server.Nations.SqliteNations.Ministers(int)` — `FROM WakfuMinisters`
- READ — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:200](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L200) — `Jondo.Wakfu.Server.Nations.SqliteNations.SpeechOf(int, long)` — `FROM WakfuMinisters`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:203](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L203) — `Jondo.Wakfu.Server.Nations.SqliteNations.Say(int, long, string)` — `UPDATE WakfuMinisters`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:208](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L208) — `Jondo.Wakfu.Server.Nations.SqliteNations.Appoint(int, long, long?)` — `INSERT OR REPLACE INTO WakfuMinisters`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:210](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L210) — `Jondo.Wakfu.Server.Nations.SqliteNations.Appoint(int, long, long?)` — `DELETE FROM WakfuMinisters`
- DDL — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:109](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L109) — `Jondo.Wakfu.Server.Nations.SqliteNations.SqliteNations(string)` — `CREATE TABLE IF NOT EXISTS WakfuMinisters`
- DDL — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:119](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L119) — `Jondo.Wakfu.Server.Nations.SqliteNations.SqliteNations(string)` — `ALTER TABLE WakfuMinisters`
- MIGRATION — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:119](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L119) — `Jondo.Wakfu.Server.Nations.SqliteNations.SqliteNations(string)` — `ADD Speech TEXT NOT NULL DEFAULT ''`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuMinisters");
SELECT COUNT(*) FROM "WakfuMinisters";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
