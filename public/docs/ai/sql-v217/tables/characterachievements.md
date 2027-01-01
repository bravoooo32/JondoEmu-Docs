# CharacterAchievements — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./characterachievements.json) | [all static SQL references](../references/characterachievements.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| AchievementId | INTEGER | yes | 2 | — |
| Claimed | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterAchievements_1 (CharacterId, AchievementId) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:453](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L453) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5707](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5707) — `Jondo.Unity.Server.DatabaseManager.EnsureProgressionTables()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| AchievementId | INTEGER | yes | 2 | — |
| Claimed | INTEGER | yes | — | 0 |
| Level | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterAchievements_1 (CharacterId, AchievementId) UNIQUE

## Static SQL read/write/migration candidates (17)
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5889](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5889) — `Jondo.Unity.Server.DatabaseManager.LoadAchievements(long)` — `FROM CharacterAchievements`
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5917](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5917) — `Jondo.Unity.Server.DatabaseManager.LoadAccountAchievements(long)` — `FROM CharacterAchievements`
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5941](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5941) — `Jondo.Unity.Server.DatabaseManager.LoadAllAchievements()` — `FROM CharacterAchievements`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5862](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5862) — `Jondo.Unity.Server.DatabaseManager.SaveAchievement(long, int, bool, int)` — `INSERT INTO CharacterAchievements`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:453](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L453) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS CharacterAchievements`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5707](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5707) — `Jondo.Unity.Server.DatabaseManager.EnsureProgressionTables()` — `CREATE TABLE IF NOT EXISTS CharacterAchievements`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5740](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5740) — `Jondo.Unity.Server.DatabaseManager.EnsureProgressionTables()` — `ALTER TABLE CharacterAchievements`
- MIGRATION — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5740](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5740) — `Jondo.Unity.Server.DatabaseManager.EnsureProgressionTables()` — `ADD Level INTEGER NOT NULL DEFAULT 0`
- WRITE — [Jondo.Unity.Replay.Tests/QuestReplay.cs:312](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Replay.Tests/QuestReplay.cs#L312) (test source; not executed) — `DELETE FROM CharacterAchievements`
- WRITE — [Jondo.Unity.Tests/Quests/TutorialLeaveTests.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/TutorialLeaveTests.cs#L38) — `Jondo.Unity.Tests.Quests.TutorialLeaveTests.Clean()` (test source; not executed) — `DELETE FROM CharacterAchievements`
- READ — [Jondo.Unity.Tests/Sessions/AchievementStateFlowTests.cs:342](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Sessions/AchievementStateFlowTests.cs#L342) — `Jondo.Unity.Tests.Sessions.AchievementStateFlowTests.Stored(int)` (test source; not executed) — `FROM CharacterAchievements`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterAchievements");
SELECT COUNT(*) FROM "CharacterAchievements";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
