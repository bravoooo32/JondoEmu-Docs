# CharacterQuests — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./characterquests.json) | [all static SQL references](../references/characterquests.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| QuestId | INTEGER | yes | 2 | — |
| StepId | INTEGER | yes | — | 0 |
| Objectives | TEXT | yes | — | '' |
| Completed | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterQuests_1 (CharacterId, QuestId) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:435](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L435) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| QuestId | INTEGER | yes | 2 | — |
| StepId | INTEGER | yes | — | 0 |
| Objectives | TEXT | yes | — | '' |
| Completed | INTEGER | yes | — | 0 |
| CompletedAt | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterQuests_1 (CharacterId, QuestId) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L32) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.ShopAccountServicesTests()` (test source; not executed)
- CREATE — [Jondo.Unity.Tests/Launcher/AccountServicesEndToEndTests.cs:199](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Launcher/AccountServicesEndToEndTests.cs#L199) — `Jondo.Unity.Tests.Launcher.AccountServicesEndToEndTests.PrivateFixture.PrivateFixture()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| QuestId | INTEGER | yes | 2 | — |
| Data | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterQuests_1 (CharacterId, QuestId) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Tests/Quests/TemporisTrackTests.cs:18](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/TemporisTrackTests.cs#L18) — `Jondo.Unity.Tests.Quests.TemporisTrackTests.LeagueNeedsTheFirstQuestAndFiveWinsAndPaysBothRewardsOnce()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | — | no | — | — |
| QuestId | — | no | — | — |
| Completed | — | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Verified lifecycle notes
- SaveQuestProgress calls EnsureQuestCompletedAtColumn before persisting progress. The migration checks PRAGMA table_info and adds CompletedAt when absent. A bundled/CREATE schema is not necessarily the effective schema. [Source](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5581)
- Deleting progress is scoped to CharacterId and QuestId. Do not force quest objectives in SQL without checking the server quest conditions and UI state. [Source](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5562)

## Static SQL read/write/migration candidates (127)
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5659](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5659) — `Jondo.Unity.Server.DatabaseManager.LoadQuestProgress(long)` — `FROM CharacterQuests`
- READ — [Jondo.Unity.Server/Managers/OsatopiaTrack.cs:87](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/OsatopiaTrack.cs#L87) — `Jondo.Unity.Server.Managers.OsatopiaTrack.PayLeague(Microsoft.Data.Sqlite.SqliteConnection, long, long, long, string, string)` — `FROM CharacterQuests`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5569](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5569) — `Jondo.Unity.Server.DatabaseManager.DeleteQuestProgress(long, int)` — `DELETE FROM CharacterQuests`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5589](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5589) — `Jondo.Unity.Server.DatabaseManager.SaveQuestProgress(long, Jondo.Unity.Server.DatabaseManager.QuestRow)` — `INSERT INTO CharacterQuests`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:435](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L435) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS CharacterQuests`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5637](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5637) — `Jondo.Unity.Server.DatabaseManager.EnsureQuestCompletedAtColumn()` — `ALTER TABLE CharacterQuests`
- MIGRATION — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5637](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5637) — `Jondo.Unity.Server.DatabaseManager.EnsureQuestCompletedAtColumn()` — `ADD CompletedAt INTEGER NOT NULL DEFAULT 0`
- WRITE — [Jondo.Unity.Replay.Tests/QuestReplay.cs:310](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Replay.Tests/QuestReplay.cs#L310) (test source; not executed) — `DELETE FROM CharacterQuests`
- DDL — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L32) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.ShopAccountServicesTests()` (test source; not executed) — `CREATE TABLE CharacterQuests`
- WRITE — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:95](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L95) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.CreateArchive(int, int)` (test source; not executed) — `INSERT INTO CharacterQuests`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterQuests");
SELECT COUNT(*) FROM "CharacterQuests";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
