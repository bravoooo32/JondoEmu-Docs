# WakfuPlayed — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfuplayed.json) | [all static SQL references](../references/wakfuplayed.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Characters/SqliteCharacters.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Characters/SqliteCharacters.cs#L39) — `Jondo.Wakfu.Server.Characters.SqliteCharacters.SqliteCharacters(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Character | INTEGER | no | 1 | — |
| Milliseconds | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Wakfu.Server/Characters/SqliteCharacters.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Characters/SqliteCharacters.cs#L55) — `Jondo.Wakfu.Server.Characters.SqliteCharacters.Played(long)` — `FROM WakfuPlayed`
- WRITE — [Jondo.Wakfu.Server/Characters/SqliteCharacters.cs:64](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Characters/SqliteCharacters.cs#L64) — `Jondo.Wakfu.Server.Characters.SqliteCharacters.Play(long, System.TimeSpan)` — `INSERT INTO WakfuPlayed`
- DDL — [Jondo.Wakfu.Server/Characters/SqliteCharacters.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Characters/SqliteCharacters.cs#L39) — `Jondo.Wakfu.Server.Characters.SqliteCharacters.SqliteCharacters(string)` — `CREATE TABLE IF NOT EXISTS WakfuPlayed`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuPlayed");
SELECT COUNT(*) FROM "WakfuPlayed";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
