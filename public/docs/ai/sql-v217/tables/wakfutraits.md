# WakfuTraits — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfutraits.json) | [all static SQL references](../references/wakfutraits.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Characters/Traits.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Characters/Traits.cs#L43) — `Jondo.Wakfu.Server.Characters.SqliteTraits.SqliteTraits(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Character | INTEGER | yes | 1 | — |
| Name | TEXT | yes | 2 | — |
| Value | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuTraits_1 (Character, Name) UNIQUE

## Static SQL read/write/migration candidates (5)
- READ — [Jondo.Wakfu.Server/Characters/Traits.cs:51](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Characters/Traits.cs#L51) — `Jondo.Wakfu.Server.Characters.SqliteTraits.Of(long, string)` — `FROM WakfuTraits`
- READ — [Jondo.Wakfu.Server/Characters/Traits.cs:82](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Characters/Traits.cs#L82) — `Jondo.Wakfu.Server.Characters.SqliteTraits.Starting(long, string)` — `FROM WakfuTraits`
- WRITE — [Jondo.Wakfu.Server/Characters/Traits.cs:61](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Characters/Traits.cs#L61) — `Jondo.Wakfu.Server.Characters.SqliteTraits.Set(long, string, long)` — `INSERT OR REPLACE INTO WakfuTraits`
- WRITE — [Jondo.Wakfu.Server/Characters/Traits.cs:72](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Characters/Traits.cs#L72) — `Jondo.Wakfu.Server.Characters.SqliteTraits.Forget(long, string)` — `DELETE FROM WakfuTraits`
- DDL — [Jondo.Wakfu.Server/Characters/Traits.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Characters/Traits.cs#L43) — `Jondo.Wakfu.Server.Characters.SqliteTraits.SqliteTraits(string)` — `CREATE TABLE IF NOT EXISTS WakfuTraits`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuTraits");
SELECT COUNT(*) FROM "WakfuTraits";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
