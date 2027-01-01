# CharacterTitles — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./charactertitles.json) | [all static SQL references](../references/charactertitles.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Titles.cs:62](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Titles.cs#L62) — `Jondo.Unity.Server.Managers.Titles.InitializeOwnership()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| TitleId | INTEGER | yes | 2 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterTitles_1 (CharacterId, TitleId) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Tests/World/EarnedWardrobeTests.cs:18](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/EarnedWardrobeTests.cs#L18) — `Jondo.Unity.Tests.World.EarnedWardrobeTests.Podium_ornaments_expire_without_losing_permanent_awards()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | — | — |
| TitleId | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (13)
- READ — [Jondo.Unity.Server/Managers/EarnedWardrobe.cs:89](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EarnedWardrobe.cs#L89) — `Jondo.Unity.Server.Managers.EarnedWardrobe.Read(Microsoft.Data.Sqlite.SqliteConnection, long, System.DateTimeOffset)` — `FROM CharacterTitles`
- READ — [Jondo.Unity.Server/Managers/Titles.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Titles.cs#L88) — `Jondo.Unity.Server.Managers.Titles.Knows(long, int)` — `FROM CharacterTitles`
- READ — [Jondo.Unity.Server/Managers/Titles.cs:137](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Titles.cs#L137) — `Jondo.Unity.Server.Managers.Titles.OwnedBy(long)` — `FROM CharacterTitles`
- WRITE — [Jondo.Unity.Server/Managers/GargandiasWeek.cs:162](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GargandiasWeek.cs#L162) — `Jondo.Unity.Server.Managers.GargandiasWeek.Pay(Microsoft.Data.Sqlite.SqliteConnection, long, long, long, long, long)` — `INSERT OR IGNORE INTO CharacterTitles`
- WRITE — [Jondo.Unity.Server/Managers/OsatopiaDeck.cs:243](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/OsatopiaDeck.cs#L243) — `Jondo.Unity.Server.Managers.OsatopiaDeck.UseDiploma(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.Managers.Equipment.Item)` — `INSERT OR IGNORE INTO CharacterTitles`
- WRITE — [Jondo.Unity.Server/Managers/Titles.cs:67](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Titles.cs#L67) — `Jondo.Unity.Server.Managers.Titles.InitializeOwnership()` — `INSERT OR IGNORE INTO CharacterTitles`
- DDL — [Jondo.Unity.Server/Managers/Titles.cs:62](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Titles.cs#L62) — `Jondo.Unity.Server.Managers.Titles.InitializeOwnership()` — `CREATE TABLE IF NOT EXISTS CharacterTitles`
- WRITE — [Jondo.Unity.Tests/Quests/QuestTitleRewardTests.cs:105](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestTitleRewardTests.cs#L105) — `Jondo.Unity.Tests.Quests.QuestTitleRewardTests.Clean()` (test source; not executed) — `DELETE FROM CharacterTitles`
- WRITE — [Jondo.Unity.Tests/Quests/TheEndOrTheBeginningTests.cs:183](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/TheEndOrTheBeginningTests.cs#L183) — `Jondo.Unity.Tests.Quests.TheEndOrTheBeginningTests.Clean()` (test source; not executed) — `DELETE FROM CharacterTitles`
- WRITE — [Jondo.Unity.Tests/Sessions/ProgressionFlowTests.cs:299](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Sessions/ProgressionFlowTests.cs#L299) — `Clean()` (test source; not executed) — `DELETE FROM CharacterTitles`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterTitles");
SELECT COUNT(*) FROM "CharacterTitles";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
