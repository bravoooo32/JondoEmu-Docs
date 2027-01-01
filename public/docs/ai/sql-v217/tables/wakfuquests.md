# WakfuQuests — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfuquests.json) | [all static SQL references](../references/wakfuquests.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Quests/QuestLog.cs:90](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Quests/QuestLog.cs#L90) — `Jondo.Wakfu.Server.Quests.SqliteQuests.SqliteQuests(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Owner | INTEGER | no | 1 | — |
| Log | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Wakfu.Server/Quests/QuestLog.cs:100](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Quests/QuestLog.cs#L100) — `Jondo.Wakfu.Server.Quests.SqliteQuests.Of(long)` — `FROM WakfuQuests`
- WRITE — [Jondo.Wakfu.Server/Quests/Neutrality.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Quests/Neutrality.cs#L43) — `Jondo.Wakfu.Server.Quests.SqliteQuests.Renounce(Jondo.Wakfu.Server.Characters.WakfuCharacter, long, long)` — `UPDATE WakfuQuests`
- WRITE — [Jondo.Wakfu.Server/Quests/QuestLog.cs:109](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Quests/QuestLog.cs#L109) — `Jondo.Wakfu.Server.Quests.SqliteQuests.Save(long, Jondo.Wakfu.Server.Quests.QuestLog)` — `INSERT OR REPLACE INTO WakfuQuests`
- DDL — [Jondo.Wakfu.Server/Quests/QuestLog.cs:90](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Quests/QuestLog.cs#L90) — `Jondo.Wakfu.Server.Quests.SqliteQuests.SqliteQuests(string)` — `CREATE TABLE IF NOT EXISTS WakfuQuests`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuQuests");
SELECT COUNT(*) FROM "WakfuQuests";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
