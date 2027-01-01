# SpellTemplates — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./spelltemplates.json) | [all static SQL references](../references/spelltemplates.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| NameId | INTEGER | no | — | — |
| Data | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Handlers/TaxCollectorEquipmentHandler.cs:229](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/TaxCollectorEquipmentHandler.cs#L229) — `Jondo.Unity.Server.Handlers.TaxCollectorHandler.IsTaxCollectorSpell(int)` — `FROM SpellTemplates`
- READ — [Jondo.Unity.Server/Managers/ClassPassives.cs:159](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ClassPassives.cs#L159) — `Jondo.Unity.Server.Managers.ClassPassives.ReadTemplates(System.Collections.Generic.HashSet<int>)` — `FROM SpellTemplates`
- READ — [Jondo.Unity.Server/Managers/GuildRaidDarkness.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidDarkness.cs#L59) — `Jondo.Unity.Server.Managers.GuildRaidDarkness.ReadTiers()` — `FROM SpellTemplates`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("SpellTemplates");
SELECT COUNT(*) FROM "SpellTemplates";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
