# CharacterElements — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./characterelements.json) | [all static SQL references](../references/characterelements.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| ElementId | INTEGER | yes | 2 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterElements_1 (CharacterId, ElementId) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:491](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L491) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
### Test fixture
- CREATE — [Jondo.Unity.Tests/Quests/TemporisTrackTests.cs:17](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/TemporisTrackTests.cs#L17) — `Jondo.Unity.Tests.Quests.TemporisTrackTests.LeagueNeedsTheFirstQuestAndFiveWinsAndPaysBothRewardsOnce()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | — | no | — | — |
| ElementId | — | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (69)
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:2650](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L2650) — `Jondo.Unity.Server.DatabaseManager.LoadElementsUsed(long)` — `FROM CharacterElements`
- READ — [Jondo.Unity.Server/Managers/OsatopiaTrack.cs:89](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/OsatopiaTrack.cs#L89) — `Jondo.Unity.Server.Managers.OsatopiaTrack.PayLeague(Microsoft.Data.Sqlite.SqliteConnection, long, long, long, string, string)` — `FROM CharacterElements`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:2606](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L2606) — `Jondo.Unity.Server.DatabaseManager.RememberElement(long, int)` — `INSERT OR IGNORE INTO CharacterElements`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:2628](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L2628) — `Jondo.Unity.Server.DatabaseManager.ForgetElements(long, int, int)` — `DELETE FROM CharacterElements`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:4070](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L4070) — `Jondo.Unity.Server.DatabaseManager.SpendItemAndRememberUse(long, int, int, int, System.Collections.Generic.IReadOnlyList<(long Uid, int Quantity)>)` — `INSERT OR IGNORE INTO CharacterElements`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:491](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L491) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS CharacterElements`
- READ — [Jondo.Unity.Tests/Content/DialoguePayoutPersistenceTests.cs:127](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Content/DialoguePayoutPersistenceTests.cs#L127) — `Jondo.Unity.Tests.Content.DialoguePayoutPersistenceTests.PersistedMarkCount(long, int)` (test source; not executed) — `FROM CharacterElements`
- WRITE — [Jondo.Unity.Tests/Content/DialoguePayoutPersistenceTests.cs:153](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Content/DialoguePayoutPersistenceTests.cs#L153) — `Jondo.Unity.Tests.Content.DialoguePayoutPersistenceTests.Clean(long)` (test source; not executed) — `DELETE FROM CharacterElements`
- WRITE — [Jondo.Unity.Tests/Economy/GatheringTests.cs:325](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/GatheringTests.cs#L325) — `Jondo.Unity.Tests.Economy.GatheringTests.Forget(long)` (test source; not executed) — `DELETE FROM CharacterElements`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterElements");
SELECT COUNT(*) FROM "CharacterElements";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
