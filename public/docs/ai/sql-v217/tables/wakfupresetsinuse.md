# WakfuPresetsInUse — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfupresetsinuse.json) | [all static SQL references](../references/wakfupresetsinuse.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Looks/SqliteLooks.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Looks/SqliteLooks.cs#L55) — `Jondo.Wakfu.Server.Looks.SqliteLooks.SqliteLooks(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Character | INTEGER | no | 1 | — |
| Account | INTEGER | yes | — | — |
| Preset | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (5)
- READ — [Jondo.Wakfu.Server/Looks/SqliteLooks.cs:82](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Looks/SqliteLooks.cs#L82) — `Jondo.Wakfu.Server.Looks.SqliteLooks.InUse(long)` — `FROM WakfuPresetsInUse`
- WRITE — [Jondo.Wakfu.Server/Looks/SqliteLooks.cs:79](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Looks/SqliteLooks.cs#L79) — `Jondo.Wakfu.Server.Looks.SqliteLooks.Drop(long, int)` — `DELETE FROM WakfuPresetsInUse`
- WRITE — [Jondo.Wakfu.Server/Looks/SqliteLooks.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Looks/SqliteLooks.cs#L88) — `Jondo.Wakfu.Server.Looks.SqliteLooks.Use(long, long, int?)` — `INSERT OR REPLACE INTO WakfuPresetsInUse`
- WRITE — [Jondo.Wakfu.Server/Looks/SqliteLooks.cs:90](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Looks/SqliteLooks.cs#L90) — `Jondo.Wakfu.Server.Looks.SqliteLooks.Use(long, long, int?)` — `DELETE FROM WakfuPresetsInUse`
- DDL — [Jondo.Wakfu.Server/Looks/SqliteLooks.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Looks/SqliteLooks.cs#L55) — `Jondo.Wakfu.Server.Looks.SqliteLooks.SqliteLooks(string)` — `CREATE TABLE IF NOT EXISTS WakfuPresetsInUse`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuPresetsInUse");
SELECT COUNT(*) FROM "WakfuPresetsInUse";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
