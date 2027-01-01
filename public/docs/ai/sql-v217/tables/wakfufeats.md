# WakfuFeats — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfufeats.json) | [all static SQL references](../references/wakfufeats.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:18](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L18) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.SqliteFeats(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Dungeon | INTEGER | yes | — | — |
| Stasis | INTEGER | yes | — | — |
| At | INTEGER | yes | — | — |
| Turns | INTEGER | yes | — | — |
| BossTurns | INTEGER | yes | — | — |
| Members | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:35](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L35) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.Of(int, System.DateTimeOffset, System.DateTimeOffset)` — `FROM WakfuFeats`
- READ — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:57](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L57) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.Accounts(string, params object[])` — `FROM WakfuFeats`
- READ — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L71) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.RecordsOf(long)` — `JOIN WakfuFeats`
- WRITE — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:83](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L83) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.Add(Jondo.Wakfu.Server.Ladders.DungeonFeat)` — `INSERT INTO WakfuFeats`
- DDL — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:18](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L18) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.SqliteFeats(string)` — `CREATE TABLE IF NOT EXISTS WakfuFeats`
- INDEX — [Jondo.Wakfu.Server/Ladders/SqliteFeats.cs:24](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Ladders/SqliteFeats.cs#L24) — `Jondo.Wakfu.Server.Ladders.SqliteFeats.SqliteFeats(string)` — `CREATE INDEX IF NOT EXISTS WakfuFeatsByDungeon ON WakfuFeats (Dungeon, At)`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuFeats");
SELECT COUNT(*) FROM "WakfuFeats";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
