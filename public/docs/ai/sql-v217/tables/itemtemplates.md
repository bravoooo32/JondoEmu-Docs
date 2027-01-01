# ItemTemplates — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./itemtemplates.json) | [all static SQL references](../references/itemtemplates.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| NameId | INTEGER | no | — | — |
| Type | INTEGER | no | — | — |
| Data | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (51)
- READ — [Jondo.Unity.Server/Bots/Outfitter.cs:161](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Bots/Outfitter.cs#L161) — `Jondo.Unity.Server.Bots.Outfitter.ReadCraftable()` — `JOIN ItemTemplates`
- READ — [Jondo.Unity.Server/Bots/Outfitter.cs:189](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Bots/Outfitter.cs#L189) — `Jondo.Unity.Server.Bots.Outfitter.ReadPrice(int)` — `FROM ItemTemplates`
- READ — [Jondo.Unity.Server/Bots/Outfitter.cs:214](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Bots/Outfitter.cs#L214) — `Jondo.Unity.Server.Bots.Outfitter.ReadPiece(int)` — `FROM ItemTemplates`
- WRITE — [Jondo.Unity.Server/Mods/AscensionMod.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/AscensionMod.cs#L32) — `Jondo.Unity.Server.Mods.AscensionMod.Install(Microsoft.Data.Sqlite.SqliteConnection)` — `INSERT OR IGNORE INTO ItemTemplates`
- READ — [Jondo.Unity.Replay.Tests/QuestReplay.cs:2159](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Replay.Tests/QuestReplay.cs#L2159) (test source; not executed) — `FROM ItemTemplates`
- READ — [Jondo.Unity.Replay.Tests/QuestReplay.cs:2631](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Replay.Tests/QuestReplay.cs#L2631) (test source; not executed) — `FROM ItemTemplates`
- READ — [Jondo.Unity.Tests/Combat/WeaponCatalogueTests.cs:53](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/WeaponCatalogueTests.cs#L53) — `Jondo.Unity.Tests.Combat.WeaponCatalogueTests.Catalogue()` (test source; not executed) — `FROM ItemTemplates`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("ItemTemplates");
SELECT COUNT(*) FROM "ItemTemplates";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
