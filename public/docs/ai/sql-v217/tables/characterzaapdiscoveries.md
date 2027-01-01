# CharacterZaapDiscoveries — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characterzaapdiscoveries.json) | [all static SQL references](../references/characterzaapdiscoveries.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/ZaapDiscoveries.cs:15](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ZaapDiscoveries.cs#L15) — `Jondo.Unity.Server.Managers.ZaapDiscoveries.EnsureTable(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| MapId | INTEGER | yes | 2 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterZaapDiscoveries_1 (CharacterId, MapId) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Tests/Combat/EpicModeTests.cs:348](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/EpicModeTests.cs#L348) — `Jondo.Unity.Tests.Combat.EpicModeTests.ZaapDiscoveries(long, long)` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| MapId | INTEGER | yes | 2 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterZaapDiscoveries_1 (CharacterId, MapId) UNIQUE

## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Unity.Server/Managers/ZaapDiscoveries.cs:47](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ZaapDiscoveries.cs#L47) — `Jondo.Unity.Server.Managers.ZaapDiscoveries.Read(long)` — `FROM CharacterZaapDiscoveries`
- WRITE — [Jondo.Unity.Server/Managers/ZaapDiscoveries.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ZaapDiscoveries.cs#L71) — `Jondo.Unity.Server.Managers.ZaapDiscoveries.Discover(long, long)` — `INSERT OR IGNORE INTO CharacterZaapDiscoveries`
- DDL — [Jondo.Unity.Server/Managers/ZaapDiscoveries.cs:15](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ZaapDiscoveries.cs#L15) — `Jondo.Unity.Server.Managers.ZaapDiscoveries.EnsureTable(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS CharacterZaapDiscoveries`
- DDL — [Jondo.Unity.Tests/Combat/EpicModeTests.cs:348](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/EpicModeTests.cs#L348) — `Jondo.Unity.Tests.Combat.EpicModeTests.ZaapDiscoveries(long, long)` (test source; not executed) — `CREATE TABLE IF NOT EXISTS CharacterZaapDiscoveries`
- WRITE — [Jondo.Unity.Tests/Combat/EpicModeTests.cs:349](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/EpicModeTests.cs#L349) — `Jondo.Unity.Tests.Combat.EpicModeTests.ZaapDiscoveries(long, long)` (test source; not executed) — `INSERT INTO CharacterZaapDiscoveries`
- WRITE — [Jondo.Unity.Tests/Movement/ZaapDiscoveryTests.cs:93](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Movement/ZaapDiscoveryTests.cs#L93) — `Jondo.Unity.Tests.Movement.ZaapDiscoveryTests.Ordinary_zaap_discovery_is_character_owned_and_controls_travel()` (test source; not executed) — `DELETE FROM CharacterZaapDiscoveries`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterZaapDiscoveries");
SELECT COUNT(*) FROM "CharacterZaapDiscoveries";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
