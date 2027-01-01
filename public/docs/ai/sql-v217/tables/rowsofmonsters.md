# RowsOfMonsters — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **test-only**. [JSON](./rowsofmonsters.json) | [all static SQL references](../references/rowsofmonsters.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Test fixture
- CREATE — [Jondo.Unity.Tests/World/MonsterCatalogueTests.cs:18](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterCatalogueTests.cs#L18) — `Jondo.Unity.Tests.World.MonsterCatalogueTests.One_read_projects_gameplay_and_spawns_and_does_not_borrow_the_connection()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| NameId | INTEGER | no | — | — |
| Look | TEXT | no | — | — |
| Data | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/World/RareMonsterTemplateTests.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/RareMonsterTemplateTests.cs#L20) — `Jondo.Unity.Tests.World.RareMonsterTemplateTests.One_read_feeds_both_pools_without_sharing_placements_or_using_the_ordinary_monsters_zones()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Data | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (7)
- DDL — [Jondo.Unity.Tests/World/MonsterCatalogueTests.cs:18](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterCatalogueTests.cs#L18) — `Jondo.Unity.Tests.World.MonsterCatalogueTests.One_read_projects_gameplay_and_spawns_and_does_not_borrow_the_connection()` (test source; not executed) — `CREATE TABLE RowsOfMonsters`
- WRITE — [Jondo.Unity.Tests/World/MonsterCatalogueTests.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterCatalogueTests.cs#L19) — `Jondo.Unity.Tests.World.MonsterCatalogueTests.One_read_projects_gameplay_and_spawns_and_does_not_borrow_the_connection()` (test source; not executed) — `INSERT INTO RowsOfMonsters`
- READ — [Jondo.Unity.Tests/World/MonsterCatalogueTests.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterCatalogueTests.cs#L33) — `Jondo.Unity.Tests.World.MonsterCatalogueTests.One_read_projects_gameplay_and_spawns_and_does_not_borrow_the_connection()` (test source; not executed) — `FROM RowsOfMonsters`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("RowsOfMonsters");
SELECT COUNT(*) FROM "RowsOfMonsters";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
