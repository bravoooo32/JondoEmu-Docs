# ItemEffects — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./itemeffects.json) | [all static SQL references](../references/itemeffects.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Rid | INTEGER | no | 1 | — |
| EffectId | INTEGER | no | — | — |
| DiceNum | INTEGER | no | — | — |
| DiceSide | INTEGER | no | — | — |
| Value | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:3732](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L3732) — `Jondo.Unity.Server.DatabaseManager.EffectsOfTemplate(Microsoft.Data.Sqlite.SqliteConnection, int)` — `FROM ItemEffects`
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:4412](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L4412) — `Jondo.Unity.Server.DatabaseManager.GetItemEffectsData(System.Collections.Generic.List<long>)` — `FROM ItemEffects`
- READ — [Jondo.Unity.Server/Managers/NpcShops.cs:222](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/NpcShops.cs#L222) — `Jondo.Unity.Server.Managers.NpcShops.LoadEffects(System.Collections.Generic.HashSet<int>)` — `FROM ItemEffects`
- READ — [Jondo.Unity.Tests/Combat/WeaponCatalogueTests.cs:48](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/WeaponCatalogueTests.cs#L48) — `Jondo.Unity.Tests.Combat.WeaponCatalogueTests.Catalogue()` (test source; not executed) — `FROM ItemEffects`
- READ — [Jondo.Unity.Tests/World/CollectorPrismPresenceTests.cs:330](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/CollectorPrismPresenceTests.cs#L330) — `Jondo.Unity.Tests.World.CollectorPrismPresenceTests.PlacementTemplate(bool, int)` (test source; not executed) — `JOIN ItemEffects`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("ItemEffects");
SELECT COUNT(*) FROM "ItemEffects";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
