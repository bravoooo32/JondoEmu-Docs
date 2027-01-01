# WakfuFeatMembers — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfufeatmembers.json) | [all static SQL references](../references/wakfufeatmembers.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:25](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L25) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.SqliteFeats(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Feat | INTEGER | yes | 2 | — |
| Character | INTEGER | yes | 1 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuFeatMembers_1 (Character, Feat) UNIQUE

## Static SQL read/write/migration candidates (5)
- READ — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L71) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.RecordsOf(long)` — `FROM WakfuFeatMembers`
- READ — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:107](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L107) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.DoneBy(long, System.DateTimeOffset)` — `FROM WakfuFeatMembers`
- READ — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:123](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L123) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.Unpaid(long, System.DateTimeOffset)` — `FROM WakfuFeatMembers`
- WRITE — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:95](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L95) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.Add(Jondo.Wakfu.Server.Ladders.DungeonFeat)` — `INSERT INTO WakfuFeatMembers`
- DDL — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:25](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L25) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.SqliteFeats(string)` — `CREATE TABLE IF NOT EXISTS WakfuFeatMembers`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuFeatMembers");
SELECT COUNT(*) FROM "WakfuFeatMembers";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
