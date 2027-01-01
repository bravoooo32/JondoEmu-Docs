# CharacterAchievementCounters — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./characterachievementcounters.json) | [all static SQL references](../references/characterachievementcounters.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| Kind | TEXT | yes | 2 | — |
| Key | INTEGER | yes | 3 | — |
| Count | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterAchievementCounters_1 (CharacterId, Kind, Key) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5714](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5714) — `Jondo.Unity.Server.DatabaseManager.EnsureProgressionTables()`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
### Test fixture
- CREATE — [Jondo.Unity.Tests/Quests/TemporisTrackTests.cs:15](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/TemporisTrackTests.cs#L15) — `Jondo.Unity.Tests.Quests.TemporisTrackTests.LeagueNeedsTheFirstQuestAndFiveWinsAndPaysBothRewardsOnce()` (test source; not executed)
- CREATE — [Jondo.Unity.Tests/Quests/TemporisTrackTests.cs:45](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/TemporisTrackTests.cs#L45) — `Jondo.Unity.Tests.Quests.TemporisTrackTests.MiaouNeedsAllOtherDistinctSpeciesOnTheCarriageMapAndCannotBeFarmed()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | — | no | 1 | — |
| Kind | — | no | 2 | — |
| Key | — | no | 3 | — |
| Count | — | no | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterAchievementCounters_1 (CharacterId, Kind, Key) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Tests/Quests/TemporisTrackTests.cs:76](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/TemporisTrackTests.cs#L76) — `Jondo.Unity.Tests.Quests.TemporisTrackTests.ProofFirstStillNeedsTheTrackAndEachClaimPaysOnlyOnce(int, int, int, int)` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Kind | TEXT | no | 2 | — |
| Key | INTEGER | no | 3 | — |
| Count | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterAchievementCounters_1 (CharacterId, Kind, Key) UNIQUE

Additional variants: see [JSON](./characterachievementcounters.json).
## Static SQL read/write/migration candidates (74)
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5767](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5767) — `Jondo.Unity.Server.DatabaseManager.LoadAchievementCounters(long)` — `FROM CharacterAchievementCounters`
- READ — [Jondo.Unity.Server/Managers/OsatopiaTrack.cs:65](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/OsatopiaTrack.cs#L65) — `Jondo.Unity.Server.Managers.OsatopiaTrack.Pay(Microsoft.Data.Sqlite.SqliteConnection, long, Jondo.Unity.Server.Managers.OsatopiaTrack.Step, bool, long, string)` — `FROM CharacterAchievementCounters`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5789](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5789) — `Jondo.Unity.Server.DatabaseManager.SaveAchievementCounter(long, string, long, long)` — `INSERT INTO CharacterAchievementCounters`
- WRITE — [Jondo.Unity.Server/Managers/IvoryExchange.cs:44](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/IvoryExchange.cs#L44) — `Jondo.Unity.Server.Managers.IvoryExchange.Pay(Microsoft.Data.Sqlite.SqliteConnection, long, long[], long, int, string)` — `UPDATE CharacterAchievementCounters`
- WRITE — [Jondo.Unity.Server/Managers/OsatopiaTrack.cs:62](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/OsatopiaTrack.cs#L62) — `Jondo.Unity.Server.Managers.OsatopiaTrack.Pay(Microsoft.Data.Sqlite.SqliteConnection, long, Jondo.Unity.Server.Managers.OsatopiaTrack.Step, bool, long, string)` — `INSERT INTO CharacterAchievementCounters`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5714](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5714) — `Jondo.Unity.Server.DatabaseManager.EnsureProgressionTables()` — `CREATE TABLE IF NOT EXISTS CharacterAchievementCounters`
- WRITE — [Jondo.Unity.Tests/Economy/MiningWorkshopFlowTests.cs:144](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MiningWorkshopFlowTests.cs#L144) — `Jondo.Unity.Tests.Economy.MiningWorkshopFlowTests.Clean(long)` (test source; not executed) — `DELETE FROM CharacterAchievementCounters`
- WRITE — [Jondo.Unity.Tests/Quests/AlmanaxActivityVisibilityTests.cs:164](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/AlmanaxActivityVisibilityTests.cs#L164) — `Jondo.Unity.Tests.Quests.AlmanaxActivityVisibilityTests.Clean()` (test source; not executed) — `DELETE FROM CharacterAchievementCounters`
- WRITE — [Jondo.Unity.Tests/Quests/AlmanaxAuxiliaryFlowTests.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/AlmanaxAuxiliaryFlowTests.cs#L43) — `Jondo.Unity.Tests.Quests.AlmanaxAuxiliaryFlowTests.Clean()` (test source; not executed) — `DELETE FROM CharacterAchievementCounters`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterAchievementCounters");
SELECT COUNT(*) FROM "CharacterAchievementCounters";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
