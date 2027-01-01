# WakfuGround — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfuground.json) | [all static SQL references](../references/wakfuground.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Crafts/SqliteGround.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Crafts/SqliteGround.cs#L31) — `Jondo.Wakfu.Server.Crafts.SqliteGround.SqliteGround(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| World | INTEGER | yes | 1 | — |
| X | INTEGER | yes | 2 | — |
| Y | INTEGER | yes | 3 | — |
| Sown | INTEGER | yes | 4 | — |
| Kind | INTEGER | yes | — | — |
| Altitude | INTEGER | yes | — | — |
| Step | INTEGER | yes | — | — |
| GrowsAt | INTEGER | yes | — | — |
| Rolled | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuGround_1 (World, X, Y, Sown) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Wakfu.Server/Crafts/SqliteGround.cs:41](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Crafts/SqliteGround.cs#L41) — `Jondo.Wakfu.Server.Crafts.SqliteGround.Of(long)` — `FROM WakfuGround`
- WRITE — [Jondo.Wakfu.Server/Crafts/SqliteGround.cs:57](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Crafts/SqliteGround.cs#L57) — `Jondo.Wakfu.Server.Crafts.SqliteGround.Save(System.Collections.Generic.IReadOnlyCollection<Jondo.Wakfu.Server.Crafts.KeptGrowth>, System.Collections.Generic.IReadOnlyCollection<Jondo.Wakfu.Server.Crafts.KeptGrowth>)` — `DELETE FROM WakfuGround`
- WRITE — [Jondo.Wakfu.Server/Crafts/SqliteGround.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Crafts/SqliteGround.cs#L59) — `Jondo.Wakfu.Server.Crafts.SqliteGround.Save(System.Collections.Generic.IReadOnlyCollection<Jondo.Wakfu.Server.Crafts.KeptGrowth>, System.Collections.Generic.IReadOnlyCollection<Jondo.Wakfu.Server.Crafts.KeptGrowth>)` — `INSERT OR REPLACE INTO WakfuGround`
- DDL — [Jondo.Wakfu.Server/Crafts/SqliteGround.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Crafts/SqliteGround.cs#L31) — `Jondo.Wakfu.Server.Crafts.SqliteGround.SqliteGround(string)` — `CREATE TABLE IF NOT EXISTS WakfuGround`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuGround");
SELECT COUNT(*) FROM "WakfuGround";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
