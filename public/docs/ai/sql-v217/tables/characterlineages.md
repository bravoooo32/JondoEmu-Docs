# CharacterLineages — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characterlineages.json) | [all static SQL references](../references/characterlineages.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Lineages.cs:249](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Lineages.cs#L249) — `Jondo.Unity.Server.Managers.Lineages.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| LineageId | INTEGER | yes | 2 | — |
| Experience | INTEGER | yes | — | 0 |
| Followed | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterLineages_1 (CharacterId, LineageId) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/LineageStorageMigrationTests.cs:17](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/LineageStorageMigrationTests.cs#L17) — `Jondo.Unity.Server.Tests.LineageStorageMigrationTests.Legacy_selection_and_each_lineages_experience_survive_the_upstream_schema(bool)` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| LineageId | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (17)
- READ — [Jondo.Unity.Server/Managers/Lineages.cs:189](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Lineages.cs#L189) — `Jondo.Unity.Server.Managers.Lineages.Read(long, System.Collections.Generic.IReadOnlyList<Jondo.Unity.Server.Managers.Lineages.Info>)` — `FROM CharacterLineages`
- WRITE — [Jondo.Unity.Server/Managers/Lineages.cs:154](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Lineages.cs#L154) — `Jondo.Unity.Server.Managers.Lineages.Follow(long, int, int)` — `INSERT INTO CharacterLineages`
- WRITE — [Jondo.Unity.Server/Managers/Lineages.cs:156](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Lineages.cs#L156) — `Jondo.Unity.Server.Managers.Lineages.Follow(long, int, int)` — `UPDATE CharacterLineages`
- WRITE — [Jondo.Unity.Server/Managers/Lineages.cs:173](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Lineages.cs#L173) — `Jondo.Unity.Server.Managers.Lineages.Earn(long, int, long)` — `INSERT INTO CharacterLineages`
- DDL — [Jondo.Unity.Server/Managers/Lineages.cs:246](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Lineages.cs#L246) — `Jondo.Unity.Server.Managers.Lineages.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `ALTER TABLE CharacterLineages`
- DDL — [Jondo.Unity.Server/Managers/Lineages.cs:249](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Lineages.cs#L249) — `Jondo.Unity.Server.Managers.Lineages.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS CharacterLineages`
- DDL — [Jondo.Unity.Server.Tests/LineageStorageMigrationTests.cs:17](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/LineageStorageMigrationTests.cs#L17) — `Jondo.Unity.Server.Tests.LineageStorageMigrationTests.Legacy_selection_and_each_lineages_experience_survive_the_upstream_schema(bool)` (test source; not executed) — `CREATE TABLE CharacterLineages`
- WRITE — [Jondo.Unity.Server.Tests/LineageStorageMigrationTests.cs:18](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/LineageStorageMigrationTests.cs#L18) — `Jondo.Unity.Server.Tests.LineageStorageMigrationTests.Legacy_selection_and_each_lineages_experience_survive_the_upstream_schema(bool)` (test source; not executed) — `INSERT INTO CharacterLineages`
- READ — [Jondo.Unity.Server.Tests/LineageStorageMigrationTests.cs:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/LineageStorageMigrationTests.cs#L27) — `Jondo.Unity.Server.Tests.LineageStorageMigrationTests.Legacy_selection_and_each_lineages_experience_survive_the_upstream_schema(bool)` (test source; not executed) — `FROM CharacterLineages`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterLineages");
SELECT COUNT(*) FROM "CharacterLineages";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
