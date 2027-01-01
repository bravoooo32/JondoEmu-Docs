# MonsterTemplates — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./monstertemplates.json) | [all static SQL references](../references/monstertemplates.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| NameId | INTEGER | no | — | — |
| Look | TEXT | no | — | — |
| Data | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Test fixture
- CREATE — [Jondo.Unity.Tests/World/ArchmonsterTests.cs:136](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/ArchmonsterTests.cs#L136) — `Jondo.Unity.Tests.World.ArchmonsterTests.Unload()` (test source; not executed)
- CREATE — [Jondo.Unity.Tests/World/RareMonsterTemplateTests.cs:108](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/RareMonsterTemplateTests.cs#L108) — `Jondo.Unity.Tests.World.RareMonsterTemplateTests.A_second_read_uses_the_current_world_and_templates_do_not_borrow_the_json_document()` (test source; not executed)
- CREATE — [Jondo.Unity.Tests/World/WantedMonsterTests.cs:98](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/WantedMonsterTests.cs#L98) — `Jondo.Unity.Tests.World.WantedMonsterTests.Unload()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | — | — |
| Data | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/World/MonsterCatalogueTests.cs:78](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterCatalogueTests.cs#L78) — `Jondo.Unity.Tests.World.MonsterCatalogueTests.Missing_values_do_not_shift_grade_positions_or_enable_unwritten_conditions()` (test source; not executed)

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
### Test fixture
- CREATE — [Jondo.Unity.Tests/World/RareMonsterTemplateTests.cs:73](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/RareMonsterTemplateTests.cs#L73) — `Jondo.Unity.Tests.World.RareMonsterTemplateTests.Spawn_projection_preserves_64_bit_flags_and_skips_invalid_rows_without_losing_later_ones()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Data | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (23)
- READ — [Jondo.Unity.Server/Managers/GuildRaidEnclave.cs:277](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidEnclave.cs#L277) — `Jondo.Unity.Server.Managers.GuildRaidEnclave.ReadColoured(int)` — `FROM MonsterTemplates`
- READ — [Jondo.Unity.Server/Managers/GuildRaidEnclave.cs:278](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidEnclave.cs#L278) — `Jondo.Unity.Server.Managers.GuildRaidEnclave.ReadColoured(int)` — `FROM MonsterTemplates`
- READ — [Jondo.Unity.Server/Managers/MonsterCatalogue.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterCatalogue.cs#L63) — `Jondo.Unity.Server.Managers.MonsterCatalogue.Read(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM MonsterTemplates`
- READ — [Jondo.Unity.Replay.Tests/QuestReplay.cs:615](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Replay.Tests/QuestReplay.cs#L615) (test source; not executed) — `FROM MonsterTemplates`
- READ — [Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs:105](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs#L105) — `Jondo.Unity.Tests.Economy.MonsterDropGradeTests.HasMonster(int)` (test source; not executed) — `FROM MonsterTemplates`
- DDL — [Jondo.Unity.Tests/World/ArchmonsterTests.cs:136](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/ArchmonsterTests.cs#L136) — `Jondo.Unity.Tests.World.ArchmonsterTests.Unload()` (test source; not executed) — `CREATE TABLE MonsterTemplates`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("MonsterTemplates");
SELECT COUNT(*) FROM "MonsterTemplates";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
