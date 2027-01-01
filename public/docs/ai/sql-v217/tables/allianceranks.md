# AllianceRanks — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./allianceranks.json) | [all static SQL references](../references/allianceranks.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/AllianceStore.cs:123](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L123) — `Jondo.Unity.Server.Managers.AllianceStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AllianceId | INTEGER | yes | 1 | — |
| RankId | INTEGER | yes | 2 | — |
| Name | TEXT | yes | — | '' |
| Rights | TEXT | yes | — | '' |
| Flag | INTEGER | yes | — | 0 |
| Icon | INTEGER | yes | — | 0 |
| Ord | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_AllianceRanks_1 (AllianceId, RankId) UNIQUE

## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Unity.Server/Managers/AllianceStore.cs:467](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L467) — `Jondo.Unity.Server.Managers.AllianceStore.Ranks(long)` — `FROM AllianceRanks`
- WRITE — [Jondo.Unity.Server/Managers/AllianceStore.cs:425](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L425) — `Jondo.Unity.Server.Managers.AllianceStore.Dissolve(Microsoft.Data.Sqlite.SqliteConnection, long)` — `DELETE FROM AllianceRanks`
- WRITE — [Jondo.Unity.Server/Managers/AllianceStore.cs:491](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L491) — `Jondo.Unity.Server.Managers.AllianceStore.SaveRank(Microsoft.Data.Sqlite.SqliteConnection, Jondo.Unity.Server.Managers.AllianceStore.Rank)` — `INSERT OR REPLACE INTO AllianceRanks`
- WRITE — [Jondo.Unity.Server/Managers/AllianceStore.cs:652](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L652) — `Jondo.Unity.Server.Managers.AllianceStore.RemoveRank(long, int, int)` — `DELETE FROM AllianceRanks`
- DDL — [Jondo.Unity.Server/Managers/AllianceStore.cs:123](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L123) — `Jondo.Unity.Server.Managers.AllianceStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS AllianceRanks`
- WRITE — [Jondo.Unity.Tests/World/AllianceRankFlowTests.cs:238](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/AllianceRankFlowTests.cs#L238) — `Jondo.Unity.Tests.World.AllianceRankFlowTests.Missing_stored_ranks_use_catalogue_defaults_without_persisting_them()` (test source; not executed) — `DELETE FROM AllianceRanks`
- READ — [Jondo.Unity.Tests/World/AllianceRankFlowTests.cs:249](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/AllianceRankFlowTests.cs#L249) — `Jondo.Unity.Tests.World.AllianceRankFlowTests.Missing_stored_ranks_use_catalogue_defaults_without_persisting_them()` (test source; not executed) — `FROM AllianceRanks`
- WRITE — [Jondo.Unity.Tests/World/AllianceRankFlowTests.cs:356](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/AllianceRankFlowTests.cs#L356) — `Jondo.Unity.Tests.World.AllianceRankFlowTests.Malformed_rights_storage_stops_entry_before_encoding_and_restores_the_callers_context()` (test source; not executed) — `UPDATE AllianceRanks`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AllianceRanks");
SELECT COUNT(*) FROM "AllianceRanks";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
