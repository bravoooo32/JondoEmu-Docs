# Effects — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./effects.json) | [all static SQL references](../references/effects.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Characteristic | INTEGER | no | — | — |
| ElementId | INTEGER | no | — | — |
| Category | INTEGER | no | — | — |
| BonusType | INTEGER | no | — | — |
| Boost | INTEGER | no | — | — |
| Active | INTEGER | no | — | — |
| UseDice | INTEGER | no | — | — |
| UseInFight | INTEGER | no | — | — |
| IsInPercent | INTEGER | no | — | — |
| ForceMinMax | INTEGER | no | — | — |
| EffectPriority | INTEGER | no | — | — |
| DescriptionId | INTEGER | no | — | — |
| Description | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Test fixture
- CREATE — [Jondo.Unity.Tests/Studio/DialogueTreeTests.cs:227](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Studio/DialogueTreeTests.cs#L227) — `Jondo.Unity.Tests.Studio.DialogueTreeTests.Shared_client_effect_catalogue_preserves_missing_descriptions_and_spell_metadata()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | — | — |
| DescriptionId | INTEGER | no | — | — |
| Description | TEXT | no | — | — |
| Characteristic | INTEGER | no | — | — |
| Category | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (18)
- READ — [Jondo.Unity.Server/Bots/Outfitter.cs:116](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Bots/Outfitter.cs#L116) — `Jondo.Unity.Server.Bots.Outfitter.ReadEffects()` — `FROM Effects`
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:3733](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L3733) — `Jondo.Unity.Server.DatabaseManager.EffectsOfTemplate(Microsoft.Data.Sqlite.SqliteConnection, int)` — `JOIN Effects`
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:4979](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L4979) — `Jondo.Unity.Server.DatabaseManager.EffectFamily(int)` — `FROM Effects`
- READ — [Jondo.Unity.Tests/Combat/WeaponCatalogueTests.cs:41](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/WeaponCatalogueTests.cs#L41) — `Jondo.Unity.Tests.Combat.WeaponCatalogueTests.Catalogue()` (test source; not executed) — `FROM Effects`
- READ — [Jondo.Unity.Tests/Items/ItemStatEffectTests.cs:28](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Items/ItemStatEffectTests.cs#L28) — `Jondo.Unity.Tests.Items.ItemStatEffectTests.Every_effect_moves_its_characteristic_the_way_its_text_reads()` (test source; not executed) — `FROM Effects`
- DDL — [Jondo.Unity.Tests/Studio/DialogueTreeTests.cs:227](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Studio/DialogueTreeTests.cs#L227) — `Jondo.Unity.Tests.Studio.DialogueTreeTests.Shared_client_effect_catalogue_preserves_missing_descriptions_and_spell_metadata()` (test source; not executed) — `CREATE TABLE Effects`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Effects");
SELECT COUNT(*) FROM "Effects";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
