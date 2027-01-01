# Spells — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./spells.json) | [all static SQL references](../references/spells.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| NameId | INTEGER | no | — | — |
| DescriptionId | INTEGER | no | — | — |
| IconId | INTEGER | no | — | — |
| TypeId | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:677](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L677) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
### Test fixture
- CREATE — [Jondo.Unity.Tests/World/SpellPairLoadingTests.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SpellPairLoadingTests.cs#L19) — `Jondo.Unity.Tests.World.SpellPairLoadingTests.Only_referenced_names_are_read_including_unreleased_variants()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| NameId | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (11)
- READ — [Jondo.Unity.Server/Managers/AlterationSpells.cs:77](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AlterationSpells.cs#L77) — `Jondo.Unity.Server.Managers.AlterationSpells.InThisWorld(System.Collections.Generic.IReadOnlyList<Jondo.Unity.Server.Managers.AlterationSpells.Row>)` — `FROM Spells`
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:4610](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L4610) — `Jondo.Unity.Server.DatabaseManager.EnsureSpellsSeeded(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM Spells`
- READ — [Jondo.Unity.Server/Managers/DreamSpells.cs:107](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DreamSpells.cs#L107) — `Jondo.Unity.Server.Managers.DreamSpells.TypeOf(int)` — `FROM Spells`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:4637](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L4637) — `Jondo.Unity.Server.DatabaseManager.EnsureSpellsSeeded(Microsoft.Data.Sqlite.SqliteConnection)` — `INSERT OR REPLACE INTO Spells`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:677](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L677) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS Spells`
- READ — [Jondo.Unity.Tests/Studio/StudioLanguageTests.cs:177](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Studio/StudioLanguageTests.cs#L177) — `Jondo.Unity.Tests.Studio.StudioLanguageTests.Spell_search_uses_the_new_language_after_the_page_was_opened()` (test source; not executed) — `FROM Spells`
- DDL — [Jondo.Unity.Tests/World/SpellPairLoadingTests.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SpellPairLoadingTests.cs#L19) — `Jondo.Unity.Tests.World.SpellPairLoadingTests.Only_referenced_names_are_read_including_unreleased_variants()` (test source; not executed) — `CREATE TABLE Spells`
- WRITE — [Jondo.Unity.Tests/World/SpellPairLoadingTests.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SpellPairLoadingTests.cs#L20) — `Jondo.Unity.Tests.World.SpellPairLoadingTests.Only_referenced_names_are_read_including_unreleased_variants()` (test source; not executed) — `INSERT INTO Spells`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Spells");
SELECT COUNT(*) FROM "Spells";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
