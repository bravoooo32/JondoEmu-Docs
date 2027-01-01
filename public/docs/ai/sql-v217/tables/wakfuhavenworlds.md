# WakfuHavenWorlds — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfuhavenworlds.json) | [all static SQL references](../references/wakfuhavenworlds.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Homes/HavenWorld.cs:119](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Homes/HavenWorld.cs#L119) — `Jondo.Wakfu.Server.Homes.SqliteHavenWorlds.SqliteHavenWorlds(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Guild | INTEGER | no | 1 | — |
| Data | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Wakfu.Server/Homes/HavenWorld.cs:126](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Homes/HavenWorld.cs#L126) — `Jondo.Wakfu.Server.Homes.SqliteHavenWorlds.All()` — `FROM WakfuHavenWorlds`
- WRITE — [Jondo.Wakfu.Server/Homes/HavenWorld.cs:135](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Homes/HavenWorld.cs#L135) — `Jondo.Wakfu.Server.Homes.SqliteHavenWorlds.Save(Jondo.Wakfu.Server.Homes.HavenWorld)` — `INSERT OR REPLACE INTO WakfuHavenWorlds`
- WRITE — [Jondo.Wakfu.Server/Homes/HavenWorld.cs:137](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Homes/HavenWorld.cs#L137) — `Jondo.Wakfu.Server.Homes.SqliteHavenWorlds.Delete(long)` — `DELETE FROM WakfuHavenWorlds`
- DDL — [Jondo.Wakfu.Server/Homes/HavenWorld.cs:119](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Homes/HavenWorld.cs#L119) — `Jondo.Wakfu.Server.Homes.SqliteHavenWorlds.SqliteHavenWorlds(string)` — `CREATE TABLE IF NOT EXISTS WakfuHavenWorlds`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuHavenWorlds");
SELECT COUNT(*) FROM "WakfuHavenWorlds";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
