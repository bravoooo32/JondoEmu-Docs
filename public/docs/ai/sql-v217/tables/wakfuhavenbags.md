# WakfuHavenBags — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfuhavenbags.json) | [all static SQL references](../references/wakfuhavenbags.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Homes/HavenBag.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Homes/HavenBag.cs#L88) — `Jondo.Wakfu.Server.Homes.SqliteHavenBags.SqliteHavenBags(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Owner | INTEGER | no | 1 | — |
| Data | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Wakfu.Server/Homes/HavenBag.cs:96](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Homes/HavenBag.cs#L96) — `Jondo.Wakfu.Server.Homes.SqliteHavenBags.Of(long)` — `FROM WakfuHavenBags`
- WRITE — [Jondo.Wakfu.Server/Homes/HavenBag.cs:105](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Homes/HavenBag.cs#L105) — `Jondo.Wakfu.Server.Homes.SqliteHavenBags.Save(Jondo.Wakfu.Server.Homes.HavenBag)` — `INSERT OR REPLACE INTO WakfuHavenBags`
- DDL — [Jondo.Wakfu.Server/Homes/HavenBag.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Homes/HavenBag.cs#L88) — `Jondo.Wakfu.Server.Homes.SqliteHavenBags.SqliteHavenBags(string)` — `CREATE TABLE IF NOT EXISTS WakfuHavenBags`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuHavenBags");
SELECT COUNT(*) FROM "WakfuHavenBags";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
