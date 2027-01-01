# InteractiveTeleports — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./interactiveteleports.json) | [all static SQL references](../references/interactiveteleports.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| SourceMapId | INTEGER | yes | 1 | — |
| ElementId | INTEGER | yes | 2 | — |
| SourceCellId | INTEGER | yes | — | — |
| GfxId | INTEGER | yes | — | — |
| InteractiveType | INTEGER | yes | — | — |
| SkillId | INTEGER | yes | — | — |
| DestinationMapId | INTEGER | yes | 3 | — |
| DestinationCellId | INTEGER | yes | 4 | — |
| SourceVersion | TEXT | yes | — | — |
| Confidence | TEXT | yes | — | — |
| ValidationStatus | TEXT | yes | — | — |
| Enabled | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: IX_InteractiveTeleports_EnabledMap (Enabled, SourceMapId); IX_InteractiveTeleports_Source (SourceMapId, ElementId); sqlite_autoindex_InteractiveTeleports_1 (SourceMapId, ElementId, DestinationMapId, DestinationCellId) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1110](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1110) — `Jondo.Unity.Server.DatabaseManager.EnsureInteractiveTeleportSchema(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| SourceMapId | INTEGER | yes | 1 | — |
| ElementId | INTEGER | yes | 2 | — |
| SourceCellId | INTEGER | yes | — | — |
| GfxId | INTEGER | yes | — | — |
| InteractiveType | INTEGER | yes | — | — |
| SkillId | INTEGER | yes | — | — |
| DestinationMapId | INTEGER | yes | 3 | — |
| DestinationCellId | INTEGER | yes | 4 | — |
| SourceVersion | TEXT | yes | — | — |
| Confidence | TEXT | yes | — | — |
| ValidationStatus | TEXT | yes | — | — |
| Enabled | INTEGER | yes | — | 0 |
| Criterion | TEXT | yes | — | '' |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_InteractiveTeleports_1 (SourceMapId, ElementId, DestinationMapId, DestinationCellId) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Tests/Movement/TeleportCatalogueCriterionTests.cs:65](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Movement/TeleportCatalogueCriterionTests.cs#L65) — `Jondo.Unity.Tests.Movement.TeleportCatalogueCriterionTests.A_table_made_before_the_criterion_gains_it_and_keeps_its_rows()` (test source; not executed)

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (16)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Interactives.cs:375](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Interactives.cs#L375) — `Jondo.Unity.Server.Dofus2.Dofus2Interactives.LoadWarps()` — `FROM InteractiveTeleports`
- READ — [Jondo.Unity.Server/Managers/TeleportManager.cs:538](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TeleportManager.cs#L538) — `Jondo.Unity.Server.Managers.TeleportManager.LoadFromDatabase()` — `FROM InteractiveTeleports`
- READ — [Jondo.Unity.Studio/Data/InteractiveCatalogue.cs:142](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Studio/Data/InteractiveCatalogue.cs#L142) — `Jondo.Unity.Studio.Data.InteractiveCatalogue.ReadExtracted()` — `FROM InteractiveTeleports`
- WRITE — [Jondo.Unity.Server/Managers/TeleportManager.cs:457](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TeleportManager.cs#L457) — `Jondo.Unity.Server.Managers.TeleportManager.ReplaceDatabase(System.Collections.Generic.IReadOnlyList<Jondo.Unity.Server.Managers.TeleportManager.ImportRow>)` — `DELETE FROM InteractiveTeleports`
- WRITE — [Jondo.Unity.Server/Managers/TeleportManager.cs:464](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TeleportManager.cs#L464) — `Jondo.Unity.Server.Managers.TeleportManager.ReplaceDatabase(System.Collections.Generic.IReadOnlyList<Jondo.Unity.Server.Managers.TeleportManager.ImportRow>)` — `INSERT INTO InteractiveTeleports`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1110](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1110) — `Jondo.Unity.Server.DatabaseManager.EnsureInteractiveTeleportSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS InteractiveTeleports`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1144](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1144) — `Jondo.Unity.Server.DatabaseManager.EnsureInteractiveTeleportSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `ALTER TABLE InteractiveTeleports`
- MIGRATION — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1144](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1144) — `Jondo.Unity.Server.DatabaseManager.EnsureInteractiveTeleportSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `ADD Criterion TEXT NOT NULL DEFAULT ''`
- INDEX — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1127](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1127) — `Jondo.Unity.Server.DatabaseManager.EnsureInteractiveTeleportSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE INDEX IF NOT EXISTS IX_InteractiveTeleports_Source ON InteractiveTeleports(SourceMapId, ElementId)`
- INDEX — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1129](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1129) — `Jondo.Unity.Server.DatabaseManager.EnsureInteractiveTeleportSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE INDEX IF NOT EXISTS IX_InteractiveTeleports_EnabledMap ON InteractiveTeleports(Enabled, SourceMapId)`
- DDL — [Jondo.Unity.Tests/Movement/TeleportCatalogueCriterionTests.cs:65](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Movement/TeleportCatalogueCriterionTests.cs#L65) — `Jondo.Unity.Tests.Movement.TeleportCatalogueCriterionTests.A_table_made_before_the_criterion_gains_it_and_keeps_its_rows()` (test source; not executed) — `CREATE TABLE InteractiveTeleports`
- WRITE — [Jondo.Unity.Tests/Movement/TeleportCatalogueCriterionTests.cs:72](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Movement/TeleportCatalogueCriterionTests.cs#L72) — `Jondo.Unity.Tests.Movement.TeleportCatalogueCriterionTests.A_table_made_before_the_criterion_gains_it_and_keeps_its_rows()` (test source; not executed) — `INSERT INTO InteractiveTeleports`
- READ — [Jondo.Unity.Tests/Movement/TeleportCatalogueCriterionTests.cs:82](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Movement/TeleportCatalogueCriterionTests.cs#L82) — `Jondo.Unity.Tests.Movement.TeleportCatalogueCriterionTests.A_table_made_before_the_criterion_gains_it_and_keeps_its_rows()` (test source; not executed) — `FROM InteractiveTeleports`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("InteractiveTeleports");
SELECT COUNT(*) FROM "InteractiveTeleports";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
