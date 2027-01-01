# CharacterSpellChoices — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./characterspellchoices.json) | [all static SQL references](../references/characterspellchoices.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| PairId | INTEGER | yes | 2 | — |
| SpellId | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterSpellChoices_1 (CharacterId, PairId) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:358](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L358) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
### Test fixture
- CREATE — [Jondo.Unity.Tests/Economy/AscensionSeedTests.cs:64](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/AscensionSeedTests.cs#L64) — `Jondo.Unity.Tests.Economy.AscensionSeedTests.Only_one_owned_seed_is_spent_and_old_gear_survives()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | — | no | — | — |
| PairId | — | no | — | — |
| SpellId | — | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Unity.Server/Managers/SpellChoices.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellChoices.cs#L43) — `Jondo.Unity.Server.Managers.SpellChoices.LoadFrom(long)` — `FROM CharacterSpellChoices`
- WRITE — [Jondo.Unity.Server/Managers/SpellChoices.cs:82](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellChoices.cs#L82) — `Jondo.Unity.Server.Managers.SpellChoices.Choose(int)` — `INSERT INTO CharacterSpellChoices`
- WRITE — [Jondo.Unity.Server/Mods/AscensionMod.cs:147](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/AscensionMod.cs#L147) — `Jondo.Unity.Server.Mods.AscensionMod.Redeem(Microsoft.Data.Sqlite.SqliteConnection, long, long, int, int, long, System.Collections.Generic.IReadOnlyList<Jondo.Unity.Server.Mods.AscensionMod.Reward>, System.Collections.Generic.IReadOnlyList<(int Pair, int Spell)>)` — `DELETE FROM CharacterSpellChoices`
- WRITE — [Jondo.Unity.Server/Mods/AscensionMod.cs:151](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/AscensionMod.cs#L151) — `Jondo.Unity.Server.Mods.AscensionMod.Redeem(Microsoft.Data.Sqlite.SqliteConnection, long, long, int, int, long, System.Collections.Generic.IReadOnlyList<Jondo.Unity.Server.Mods.AscensionMod.Reward>, System.Collections.Generic.IReadOnlyList<(int Pair, int Spell)>)` — `INSERT INTO CharacterSpellChoices`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:358](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L358) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS CharacterSpellChoices`
- DDL — [Jondo.Unity.Tests/Economy/AscensionSeedTests.cs:64](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/AscensionSeedTests.cs#L64) — `Jondo.Unity.Tests.Economy.AscensionSeedTests.Only_one_owned_seed_is_spent_and_old_gear_survives()` (test source; not executed) — `CREATE TABLE CharacterSpellChoices`
- WRITE — [Jondo.Unity.Tests/Social/ShopRemodelTests.cs:37](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Social/ShopRemodelTests.cs#L37) — `Jondo.Unity.Tests.Social.ShopRemodelTests.Class_change_keeps_progression_scrolls_inventory_and_palettes_but_resets_class_state(int)` (test source; not executed) — `INSERT INTO CharacterSpellChoices`
- WRITE — [Jondo.Unity.Tests/Social/ShopRemodelTests.cs:259](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Social/ShopRemodelTests.cs#L259) — `Jondo.Unity.Tests.Social.ShopRemodelTests.Name_potion_requires_native_name_selection_and_preserves_every_other_field()` (test source; not executed) — `INSERT INTO CharacterSpellChoices`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterSpellChoices");
SELECT COUNT(*) FROM "CharacterSpellChoices";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
