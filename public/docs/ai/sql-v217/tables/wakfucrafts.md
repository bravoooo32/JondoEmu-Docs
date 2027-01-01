# WakfuCrafts — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfucrafts.json) | [all static SQL references](../references/wakfucrafts.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Crafts/SqliteCrafts.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Crafts/SqliteCrafts.cs#L34) — `Jondo.Wakfu.Server.Crafts.SqliteCrafts.SqliteCrafts(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Account | INTEGER | yes | 1 | — |
| Craft | INTEGER | yes | 2 | — |
| Experience | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuCrafts_1 (Account, Craft) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Wakfu.Server/Crafts/SqliteCrafts.cs:44](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Crafts/SqliteCrafts.cs#L44) — `Jondo.Wakfu.Server.Crafts.SqliteCrafts.Of(long)` — `FROM WakfuCrafts`
- WRITE — [Jondo.Wakfu.Server/Crafts/SqliteCrafts.cs:58](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Crafts/SqliteCrafts.cs#L58) — `Jondo.Wakfu.Server.Crafts.SqliteCrafts.Add(long, int, long)` — `INSERT INTO WakfuCrafts`
- WRITE — [Jondo.Wakfu.Server/WakfuMove.cs:119](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/WakfuMove.cs#L119) — `Jondo.Wakfu.Server.WakfuMove.Joining.Run()` — `INSERT INTO WakfuCrafts`
- DDL — [Jondo.Wakfu.Server/Crafts/SqliteCrafts.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Crafts/SqliteCrafts.cs#L34) — `Jondo.Wakfu.Server.Crafts.SqliteCrafts.SqliteCrafts(string)` — `CREATE TABLE IF NOT EXISTS WakfuCrafts`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuCrafts");
SELECT COUNT(*) FROM "WakfuCrafts";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
