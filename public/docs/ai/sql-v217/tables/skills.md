# Skills — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./skills.json) | [all static SQL references](../references/skills.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| NameId | INTEGER | yes | — | — |
| ParentJobId | INTEGER | yes | — | — |
| ElementActionId | INTEGER | yes | — | — |
| LevelMin | INTEGER | yes | — | — |
| GatheredResourceItem | INTEGER | yes | — | — |
| Cursor | INTEGER | yes | — | — |
| Range | INTEGER | yes | — | — |
| UseAnimation | TEXT | yes | — | '' |
| UseRangeInClient | INTEGER | yes | — | 0 |
| ClientDisplay | INTEGER | yes | — | 0 |
| AvailableInHouse | INTEGER | yes | — | 0 |
| AllowMarking | INTEGER | yes | — | 0 |
| IsForgemagus | INTEGER | yes | — | 0 |

Foreign keys: ParentJobId → Jobs.Id (NO ACTION)

Indexes: IX_Skills_ElementActionId (ElementActionId); IX_Skills_ParentJobId (ParentJobId)

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1030](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1030) — `Jondo.Unity.Server.DatabaseManager.EnsureProfessionCatalogSchema(Microsoft.Data.Sqlite.SqliteConnection)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (7)
- READ — [Jondo.Unity.Server/Managers/GuildRaidSaltDeposits.cs:84](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidSaltDeposits.cs#L84) — `Jondo.Unity.Server.Managers.GuildRaidSaltDeposits.SkillOf(int)` — `FROM Skills`
- READ — [Jondo.Unity.Server/Managers/Resources.cs:335](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Resources.cs#L335) — `Jondo.Unity.Server.Managers.Resources.SkillOf(int)` — `FROM Skills`
- READ — [Jondo.Unity.Server/Managers/SkillManager.cs:202](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SkillManager.cs#L202) — `Jondo.Unity.Server.Managers.SkillManager.LoadFromDatabase()` — `FROM Skills`
- WRITE — [Jondo.Unity.Server/Managers/SkillManager.cs:128](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SkillManager.cs#L128) — `Jondo.Unity.Server.Managers.SkillManager.Import(System.Collections.Generic.List<Jondo.Unity.Server.Managers.SkillManager.SourceSkill>)` — `INSERT INTO Skills`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1030](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1030) — `Jondo.Unity.Server.DatabaseManager.EnsureProfessionCatalogSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS Skills`
- INDEX — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1084](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1084) — `Jondo.Unity.Server.DatabaseManager.EnsureProfessionCatalogSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE INDEX IF NOT EXISTS IX_Skills_ParentJobId ON Skills(ParentJobId)`
- INDEX — [Jondo.Unity.Server/Managers/DatabaseManager.cs:1085](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1085) — `Jondo.Unity.Server.DatabaseManager.EnsureProfessionCatalogSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE INDEX IF NOT EXISTS IX_Skills_ElementActionId ON Skills(ElementActionId)`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Skills");
SELECT COUNT(*) FROM "Skills";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
