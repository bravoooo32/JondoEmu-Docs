# WakfuCompanions — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfucompanions.json) | [all static SQL references](../references/wakfucompanions.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Companions/SqliteCompanions.cs:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Companions/SqliteCompanions.cs#L27) — `Jondo.Wakfu.Server.Companions.SqliteCompanions.SqliteCompanions(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Uid | INTEGER | no | 1 | — |
| Account | INTEGER | yes | — | — |
| Kind | INTEGER | yes | — | — |
| Experience | INTEGER | yes | — | — |
| Name | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (6)
- READ — [Jondo.Wakfu.Server/Companions/SqliteCompanions.cs:37](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Companions/SqliteCompanions.cs#L37) — `Jondo.Wakfu.Server.Companions.SqliteCompanions.Of(long)` — `FROM WakfuCompanions`
- WRITE — [Jondo.Wakfu.Server/Companions/SqliteCompanions.cs:50](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Companions/SqliteCompanions.cs#L50) — `Jondo.Wakfu.Server.Companions.SqliteCompanions.Add(long, int, long, string)` — `INSERT INTO WakfuCompanions`
- WRITE — [Jondo.Wakfu.Server/Companions/SqliteCompanions.cs:58](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Companions/SqliteCompanions.cs#L58) — `Jondo.Wakfu.Server.Companions.SqliteCompanions.Save(Jondo.Wakfu.Server.Companions.Companion)` — `UPDATE WakfuCompanions`
- WRITE — [Jondo.Wakfu.Server/Companions/SqliteCompanions.cs:64](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Companions/SqliteCompanions.cs#L64) — `Jondo.Wakfu.Server.Companions.SqliteCompanions.Drop(long)` — `DELETE FROM WakfuCompanions`
- DDL — [Jondo.Wakfu.Server/Companions/SqliteCompanions.cs:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Companions/SqliteCompanions.cs#L27) — `Jondo.Wakfu.Server.Companions.SqliteCompanions.SqliteCompanions(string)` — `CREATE TABLE IF NOT EXISTS WakfuCompanions`
- INDEX — [Jondo.Wakfu.Server/Companions/SqliteCompanions.cs:28](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Companions/SqliteCompanions.cs#L28) — `Jondo.Wakfu.Server.Companions.SqliteCompanions.SqliteCompanions(string)` — `CREATE INDEX IF NOT EXISTS WakfuCompanionsByAccount ON WakfuCompanions (Account)`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuCompanions");
SELECT COUNT(*) FROM "WakfuCompanions";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
