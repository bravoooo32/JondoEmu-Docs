# CharacterLineageExperience — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **test-only**. [JSON](./characterlineageexperience.json) | [all static SQL references](../references/characterlineageexperience.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/LineageStorageMigrationTests.cs:22](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/LineageStorageMigrationTests.cs#L22) — `Jondo.Unity.Server.Tests.LineageStorageMigrationTests.Legacy_selection_and_each_lineages_experience_survive_the_upstream_schema(bool)` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | — | — |
| LineageId | INTEGER | no | — | — |
| Experience | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Managers/Lineages.cs:262](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Lineages.cs#L262) — `Jondo.Unity.Server.Managers.Lineages.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM CharacterLineageExperience`
- DDL — [Jondo.Unity.Server.Tests/LineageStorageMigrationTests.cs:22](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/LineageStorageMigrationTests.cs#L22) — `Jondo.Unity.Server.Tests.LineageStorageMigrationTests.Legacy_selection_and_each_lineages_experience_survive_the_upstream_schema(bool)` (test source; not executed) — `CREATE TABLE CharacterLineageExperience`
- WRITE — [Jondo.Unity.Server.Tests/LineageStorageMigrationTests.cs:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/LineageStorageMigrationTests.cs#L23) — `Jondo.Unity.Server.Tests.LineageStorageMigrationTests.Legacy_selection_and_each_lineages_experience_survive_the_upstream_schema(bool)` (test source; not executed) — `INSERT INTO CharacterLineageExperience`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterLineageExperience");
SELECT COUNT(*) FROM "CharacterLineageExperience";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
