# WakfuGovernors — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfugovernors.json) | [all static SQL references](../references/wakfugovernors.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:107](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L107) — `Jondo.Wakfu.Server.Nations.SqliteNations.SqliteNations(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Nation | INTEGER | no | 1 | — |
| Character | INTEGER | yes | — | — |
| Since | INTEGER | yes | — | — |
| Speech | TEXT | yes | — | — |
| Title | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (13)
- READ — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:181](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L181) — `Jondo.Wakfu.Server.Nations.SqliteNations.Governor(int)` — `FROM WakfuGovernors`
- READ — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:189](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L189) — `Jondo.Wakfu.Server.Nations.SqliteNations.Govern(int, Jondo.Wakfu.Server.Nations.InOffice?)` — `FROM WakfuGovernors`
- READ — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:227](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L227) — `FROM WakfuGovernors`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:187](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L187) — `Jondo.Wakfu.Server.Nations.SqliteNations.Govern(int, Jondo.Wakfu.Server.Nations.InOffice?)` — `DELETE FROM WakfuGovernors`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:189](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L189) — `Jondo.Wakfu.Server.Nations.SqliteNations.Govern(int, Jondo.Wakfu.Server.Nations.InOffice?)` — `INSERT OR REPLACE INTO WakfuGovernors`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:276](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L276) — `Jondo.Wakfu.Server.Nations.SqliteNations.Review(int, long, int, System.DateTimeOffset)` — `DELETE FROM WakfuGovernors`
- DDL — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:107](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L107) — `Jondo.Wakfu.Server.Nations.SqliteNations.SqliteNations(string)` — `CREATE TABLE IF NOT EXISTS WakfuGovernors`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuGovernors");
SELECT COUNT(*) FROM "WakfuGovernors";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
