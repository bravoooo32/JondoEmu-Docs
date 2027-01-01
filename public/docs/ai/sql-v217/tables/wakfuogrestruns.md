# WakfuOgrestRuns — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfuogrestruns.json) | [all static SQL references](../references/wakfuogrestruns.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L20) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.SqliteFeats(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Feat | INTEGER | no | 1 | — |
| Score | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:35](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L35) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.Of(int, System.DateTimeOffset, System.DateTimeOffset)` — `JOIN WakfuOgrestRuns`
- WRITE — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L88) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.Add(Jondo.Wakfu.Server.Ladders.DungeonFeat)` — `INSERT INTO WakfuOgrestRuns`
- DDL — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L20) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.SqliteFeats(string)` — `CREATE TABLE IF NOT EXISTS WakfuOgrestRuns`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuOgrestRuns");
SELECT COUNT(*) FROM "WakfuOgrestRuns";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
