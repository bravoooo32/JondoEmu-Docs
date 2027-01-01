# KoliseoRatings — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./koliseoratings.json) | [all static SQL references](../references/koliseoratings.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| Mode | INTEGER | yes | 2 | — |
| Season | INTEGER | yes | — | — |
| Rating | INTEGER | yes | — | — |
| League | INTEGER | yes | — | — |
| BestLeague | INTEGER | yes | — | — |
| PlacementLeft | INTEGER | yes | — | — |
| SeasonWins | INTEGER | yes | — | — |
| SeasonFights | INTEGER | yes | — | — |
| DayWins | INTEGER | yes | — | — |
| DayFights | INTEGER | yes | — | — |
| Day | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_KoliseoRatings_1 (CharacterId, Mode) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/KoliseoLadder.cs:278](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoLadder.cs#L278) — `Jondo.Unity.Server.Managers.KoliseoLadder.Open()`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
### Test fixture
- CREATE — [Jondo.Unity.Tests/Combat/KoliseoLadderTests.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/KoliseoLadderTests.cs#L59) — `Jondo.Unity.Tests.Combat.KoliseoLadderTests.Podium_keeps_three_placed_legends_per_ranked_mode_across_worlds()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | — | no | — | — |
| Mode | — | no | — | — |
| Season | — | no | — | — |
| Rating | — | no | — | — |
| League | — | no | — | — |
| PlacementLeft | — | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/Combat/KoliseoLadderTests.cs:117](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/KoliseoLadderTests.cs#L117) — `Jondo.Unity.Tests.Combat.KoliseoLadderTests.Legend_position_counts_other_worlds_and_breaks_ties_without_ghosts()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | — | — |
| Season | INTEGER | no | — | — |
| Mode | INTEGER | no | — | — |
| PlacementLeft | INTEGER | no | — | — |
| League | INTEGER | no | — | — |
| Rating | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

Additional variants: see [JSON](./koliseoratings.json).
## Static SQL read/write/migration candidates (17)
- READ — [Jondo.Unity.Server/Managers/KoliseoLadder.cs:119](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoLadder.cs#L119) — `Jondo.Unity.Server.Managers.KoliseoLadder.LegendPosition(Microsoft.Data.Sqlite.SqliteConnection, Jondo.Unity.Server.Managers.KoliseoLadder.Standing)` — `FROM KoliseoRatings`
- READ — [Jondo.Unity.Server/Managers/KoliseoLadder.cs:204](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoLadder.cs#L204) — `Jondo.Unity.Server.Managers.KoliseoLadder.PlacedIn(int)` — `FROM KoliseoRatings`
- READ — [Jondo.Unity.Server/Managers/KoliseoLadder.cs:319](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoLadder.cs#L319) — `Jondo.Unity.Server.Managers.KoliseoLadder.SavePodium(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, int, int)` — `FROM KoliseoRatings`
- WRITE — [Jondo.Unity.Server/Managers/CharacterRemodel.cs:193](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterRemodel.cs#L193) — `Jondo.Unity.Server.Managers.CharacterRemodel.Apply(long, int, long, Jondo.Unity.Protocol.Game.CharacterRemodelingInformation)` — `UPDATE KoliseoRatings`
- WRITE — [Jondo.Unity.Server/Managers/KoliseoLadder.cs:429](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoLadder.cs#L429) — `Jondo.Unity.Server.Managers.KoliseoLadder.Write(Microsoft.Data.Sqlite.SqliteConnection, Jondo.Unity.Server.Managers.KoliseoLadder.Standing)` — `INSERT OR REPLACE INTO KoliseoRatings`
- WRITE — [Jondo.Unity.Server/Managers/KoliseoLadder.cs:454](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoLadder.cs#L454) — `Jondo.Unity.Server.Managers.KoliseoLadder.Erase(long)` — `DELETE FROM KoliseoRatings`
- DDL — [Jondo.Unity.Server/Managers/KoliseoLadder.cs:278](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoLadder.cs#L278) — `Jondo.Unity.Server.Managers.KoliseoLadder.Open()` — `CREATE TABLE IF NOT EXISTS KoliseoRatings`
- DDL — [Jondo.Unity.Tests/Combat/KoliseoLadderTests.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/KoliseoLadderTests.cs#L59) — `Jondo.Unity.Tests.Combat.KoliseoLadderTests.Podium_keeps_three_placed_legends_per_ranked_mode_across_worlds()` (test source; not executed) — `CREATE TABLE KoliseoRatings`
- WRITE — [Jondo.Unity.Tests/Combat/KoliseoLadderTests.cs:61](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/KoliseoLadderTests.cs#L61) — `Jondo.Unity.Tests.Combat.KoliseoLadderTests.Podium_keeps_three_placed_legends_per_ranked_mode_across_worlds()` (test source; not executed) — `INSERT INTO KoliseoRatings`
- WRITE — [Jondo.Unity.Tests/Combat/KoliseoLadderTests.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/KoliseoLadderTests.cs#L71) — `Jondo.Unity.Tests.Combat.KoliseoLadderTests.Podium_keeps_three_placed_legends_per_ranked_mode_across_worlds()` (test source; not executed) — `DELETE FROM KoliseoRatings`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("KoliseoRatings");
SELECT COUNT(*) FROM "KoliseoRatings";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
