# WakfuCandidates — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfucandidates.json) | [all static SQL references](../references/wakfucandidates.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:105](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L105) — `Jondo.Wakfu.Server.Nations.SqliteNations.SqliteNations(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Nation | INTEGER | yes | 1 | — |
| Election | INTEGER | yes | 2 | — |
| Character | INTEGER | yes | 3 | — |
| Slogan | TEXT | yes | — | — |
| Votes | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuCandidates_1 (Nation, Election, Character) UNIQUE

## Static SQL read/write/migration candidates (6)
- READ — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:164](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L164) — `Jondo.Wakfu.Server.Nations.SqliteNations.Candidates(int, System.DateTimeOffset)` — `FROM WakfuCandidates`
- READ — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:174](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L174) — `Jondo.Wakfu.Server.Nations.SqliteNations.Vote(int, System.DateTimeOffset, long, long)` — `FROM WakfuCandidates`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:168](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L168) — `Jondo.Wakfu.Server.Nations.SqliteNations.Stand(int, System.DateTimeOffset, long, string)` — `INSERT OR IGNORE INTO WakfuCandidates`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:177](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L177) — `Jondo.Wakfu.Server.Nations.SqliteNations.Vote(int, System.DateTimeOffset, long, long)` — `UPDATE WakfuCandidates`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:290](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L290) — `Jondo.Wakfu.Server.Nations.SqliteNations.Leave(int, long)` — `DELETE FROM WakfuCandidates`
- DDL — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:105](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L105) — `Jondo.Wakfu.Server.Nations.SqliteNations.SqliteNations(string)` — `CREATE TABLE IF NOT EXISTS WakfuCandidates`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuCandidates");
SELECT COUNT(*) FROM "WakfuCandidates";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
