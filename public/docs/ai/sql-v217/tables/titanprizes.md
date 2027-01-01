# TitanPrizes — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./titanprizes.json) | [all static SQL references](../references/titanprizes.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GargandiasWeek.cs:76](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GargandiasWeek.cs#L76) — `Jondo.Unity.Server.Managers.GargandiasWeek.Record(Microsoft.Data.Sqlite.SqliteConnection, long, long[], long)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Player | INTEGER | no | 1 | — |
| Week | INTEGER | no | 2 | — |
| Place | INTEGER | no | — | — |
| Ornament | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_TitanPrizes_1 (Player, Week) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Tests/World/EarnedWardrobeTests.cs:22](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/EarnedWardrobeTests.cs#L22) — `Jondo.Unity.Tests.World.EarnedWardrobeTests.Podium_ornaments_expire_without_losing_permanent_awards()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Player | INTEGER | no | — | — |
| Ornament | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (6)
- READ — [Jondo.Unity.Server/Managers/EarnedWardrobe.cs:104](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EarnedWardrobe.cs#L104) — `Jondo.Unity.Server.Managers.EarnedWardrobe.Read(Microsoft.Data.Sqlite.SqliteConnection, long, System.DateTimeOffset)` — `FROM TitanPrizes`
- READ — [Jondo.Unity.Server/Managers/GargandiasWeek.cs:124](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GargandiasWeek.cs#L124) — `Jondo.Unity.Server.Managers.GargandiasWeek.Pending(Microsoft.Data.Sqlite.SqliteConnection, long, long)` — `FROM TitanPrizes`
- WRITE — [Jondo.Unity.Server/Managers/GargandiasWeek.cs:141](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GargandiasWeek.cs#L141) — `Jondo.Unity.Server.Managers.GargandiasWeek.Pay(Microsoft.Data.Sqlite.SqliteConnection, long, long, long, long, long)` — `INSERT OR IGNORE INTO TitanPrizes`
- DDL — [Jondo.Unity.Server/Managers/GargandiasWeek.cs:76](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GargandiasWeek.cs#L76) — `Jondo.Unity.Server.Managers.GargandiasWeek.Record(Microsoft.Data.Sqlite.SqliteConnection, long, long[], long)` — `CREATE TABLE IF NOT EXISTS TitanPrizes`
- DDL — [Jondo.Unity.Tests/World/EarnedWardrobeTests.cs:22](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/EarnedWardrobeTests.cs#L22) — `Jondo.Unity.Tests.World.EarnedWardrobeTests.Podium_ornaments_expire_without_losing_permanent_awards()` (test source; not executed) — `CREATE TABLE TitanPrizes`
- WRITE — [Jondo.Unity.Tests/World/EarnedWardrobeTests.cs:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/EarnedWardrobeTests.cs#L23) — `Jondo.Unity.Tests.World.EarnedWardrobeTests.Podium_ornaments_expire_without_losing_permanent_awards()` (test source; not executed) — `INSERT INTO TitanPrizes`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("TitanPrizes");
SELECT COUNT(*) FROM "TitanPrizes";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
