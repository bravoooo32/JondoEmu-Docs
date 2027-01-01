# RaidPodium36 — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./raidpodium36.json) | [all static SQL references](../references/raidpodium36.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildRaidLadder.cs:69](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidLadder.cs#L69) — `Jondo.Unity.Server.Managers.GuildRaidLadder.Open()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Player | INTEGER | no | 1 | — |
| Week | TEXT | no | 2 | — |
| RaidId | INTEGER | no | 3 | — |
| Title | INTEGER | no | — | — |
| Ornament | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_RaidPodium36_1 (Player, Week, RaidId) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Tests/World/EarnedWardrobeTests.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/EarnedWardrobeTests.cs#L20) — `Jondo.Unity.Tests.World.EarnedWardrobeTests.Podium_ornaments_expire_without_losing_permanent_awards()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Player | INTEGER | no | — | — |
| Week | TEXT | no | — | — |
| Title | INTEGER | no | — | — |
| Ornament | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (7)
- READ — [Jondo.Unity.Server/Managers/EarnedWardrobe.cs:105](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EarnedWardrobe.cs#L105) — `Jondo.Unity.Server.Managers.EarnedWardrobe.Read(Microsoft.Data.Sqlite.SqliteConnection, long, System.DateTimeOffset)` — `FROM RaidPodium36`
- READ — [Jondo.Unity.Server/Managers/EarnedWardrobe.cs:106](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EarnedWardrobe.cs#L106) — `Jondo.Unity.Server.Managers.EarnedWardrobe.Read(Microsoft.Data.Sqlite.SqliteConnection, long, System.DateTimeOffset)` — `FROM RaidPodium36`
- WRITE — [Jondo.Unity.Server/Managers/GuildRaidLadder.cs:98](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidLadder.cs#L98) — `Jondo.Unity.Server.Managers.GuildRaidLadder.MarkPaid(long, bool, string, int, Jondo.Unity.Server.Managers.GuildRaidCatalogue.LadderReward)` — `INSERT INTO RaidPodium36`
- DDL — [Jondo.Unity.Server/Managers/GuildRaidLadder.cs:69](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidLadder.cs#L69) — `Jondo.Unity.Server.Managers.GuildRaidLadder.Open()` — `CREATE TABLE IF NOT EXISTS RaidPodium36`
- DDL — [Jondo.Unity.Tests/World/EarnedWardrobeTests.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/EarnedWardrobeTests.cs#L20) — `Jondo.Unity.Tests.World.EarnedWardrobeTests.Podium_ornaments_expire_without_losing_permanent_awards()` (test source; not executed) — `CREATE TABLE RaidPodium36`
- WRITE — [Jondo.Unity.Tests/World/EarnedWardrobeTests.cs:21](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/EarnedWardrobeTests.cs#L21) — `Jondo.Unity.Tests.World.EarnedWardrobeTests.Podium_ornaments_expire_without_losing_permanent_awards()` (test source; not executed) — `INSERT INTO RaidPodium36`
- READ — [Jondo.Unity.Tests/World/GuildRaidLadderTests.cs:129](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildRaidLadderTests.cs#L129) — `Jondo.Unity.Tests.World.GuildRaidLadderTests.Only_the_best_run_participants_receive_the_podium()` (test source; not executed) — `FROM RaidPodium36`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("RaidPodium36");
SELECT COUNT(*) FROM "RaidPodium36";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
