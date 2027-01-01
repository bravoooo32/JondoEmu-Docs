# WakfuNationLinks — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfunationlinks.json) | [all static SQL references](../references/wakfunationlinks.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:114](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L114) — `Jondo.Wakfu.Server.Nations.SqliteNations.SqliteNations(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Nation | INTEGER | yes | 1 | — |
| Other | INTEGER | yes | 2 | — |
| Wanted | INTEGER | yes | 3 | — |
| Link | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuNationLinks_1 (Nation, Other, Wanted) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:298](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L298) — `Jondo.Wakfu.Server.Nations.SqliteNations.Links(int, bool)` — `FROM WakfuNationLinks`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:304](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L304) — `Jondo.Wakfu.Server.Nations.SqliteNations.Link(int, int, bool, int?)` — `INSERT OR REPLACE INTO WakfuNationLinks`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:306](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L306) — `Jondo.Wakfu.Server.Nations.SqliteNations.Link(int, int, bool, int?)` — `DELETE FROM WakfuNationLinks`
- DDL — [Jondo.Wakfu.Server/Nations/SqliteNations.cs:114](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteNations.cs#L114) — `Jondo.Wakfu.Server.Nations.SqliteNations.SqliteNations(string)` — `CREATE TABLE IF NOT EXISTS WakfuNationLinks`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuNationLinks");
SELECT COUNT(*) FROM "WakfuNationLinks";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
