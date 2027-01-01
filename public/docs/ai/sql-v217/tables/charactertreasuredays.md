# CharacterTreasureDays — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./charactertreasuredays.json) | [all static SQL references](../references/charactertreasuredays.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/TreasureQuests.cs:197](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TreasureQuests.cs#L197) — `Jondo.Unity.Server.Managers.TreasureQuests.EnsureTable()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| QuestId | INTEGER | yes | 2 | — |
| Day | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterTreasureDays_1 (CharacterId, QuestId) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/TreasureQuests.cs:138](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TreasureQuests.cs#L138) — `Jondo.Unity.Server.Managers.TreasureQuests.HuntedOn(long, int)` — `FROM CharacterTreasureDays`
- WRITE — [Jondo.Unity.Server/Managers/TreasureQuests.cs:158](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TreasureQuests.cs#L158) — `Jondo.Unity.Server.Managers.TreasureQuests.MarkHunted(long, int, string)` — `INSERT INTO CharacterTreasureDays`
- WRITE — [Jondo.Unity.Server/Managers/TreasureQuests.cs:179](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TreasureQuests.cs#L179) — `Jondo.Unity.Server.Managers.TreasureQuests.ReleaseDay(long, int, string)` — `DELETE FROM CharacterTreasureDays`
- DDL — [Jondo.Unity.Server/Managers/TreasureQuests.cs:197](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TreasureQuests.cs#L197) — `Jondo.Unity.Server.Managers.TreasureQuests.EnsureTable()` — `CREATE TABLE IF NOT EXISTS CharacterTreasureDays`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterTreasureDays");
SELECT COUNT(*) FROM "CharacterTreasureDays";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
