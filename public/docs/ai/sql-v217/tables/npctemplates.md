# NpcTemplates — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./npctemplates.json) | [all static SQL references](../references/npctemplates.json).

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

## Static SQL read/write/migration candidates (20)
- READ — [Jondo.Unity.Server/Handlers/AlmanaxOfferingHandler.cs:400](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/AlmanaxOfferingHandler.cs#L400) — `Jondo.Unity.Server.Handlers.AlmanaxOfferingHandler.NameOf(int)` — `FROM NpcTemplates`
- READ — [Jondo.Unity.Server/Managers/NpcFights.cs:476](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/NpcFights.cs#L476) — `Jondo.Unity.Server.Managers.NpcFights.WorldIds.Read()` — `FROM NpcTemplates`
- READ — [Jondo.Unity.Server/Managers/Npcs.cs:284](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L284) — `Jondo.Unity.Server.Managers.Npcs.Read(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM NpcTemplates`
- READ — [Jondo.Unity.Tests/Studio/StudioLanguageTests.cs:49](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Studio/StudioLanguageTests.cs#L49) — `Jondo.Unity.Tests.Studio.StudioLanguageTests.Dialogue_catalogue_follows_language_without_discarding_unsaved_changes()` (test source; not executed) — `FROM NpcTemplates`
- READ — [Jondo.Unity.Tests/World/AbsentNpcPlacementTests.cs:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/AbsentNpcPlacementTests.cs#L27) — `Jondo.Unity.Tests.World.AbsentNpcPlacementTests.A_placement_whose_npc_or_map_this_world_lacks_is_left_out()` (test source; not executed) — `FROM NpcTemplates`
- READ — [Jondo.Unity.Tests/World/ContributorStatuesTests.cs:56](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/ContributorStatuesTests.cs#L56) — `Jondo.Unity.Tests.World.ContributorStatuesTests.TemplateEntries(string)` (test source; not executed) — `FROM NpcTemplates`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("NpcTemplates");
SELECT COUNT(*) FROM "NpcTemplates";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
