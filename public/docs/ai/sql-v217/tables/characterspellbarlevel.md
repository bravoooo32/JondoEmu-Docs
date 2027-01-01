# CharacterSpellBarLevel — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characterspellbarlevel.json) | [all static SQL references](../references/characterspellbarlevel.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:526](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L526) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Level | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/WeaponShortcutBarTests.cs:28](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/WeaponShortcutBarTests.cs#L28) — `Jondo.Unity.Server.Tests.WeaponShortcutBarTests.WeaponShortcutBarTests()` (test source; not executed)
- CREATE — [Jondo.Unity.Tests/Social/ShopRemodelTests.cs:35](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Social/ShopRemodelTests.cs#L35) — `Jondo.Unity.Tests.Social.ShopRemodelTests.Class_change_keeps_progression_scrolls_inventory_and_palettes_but_resets_class_state(int)` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Level | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/Economy/AscensionSeedTests.cs:66](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/AscensionSeedTests.cs#L66) — `Jondo.Unity.Tests.Economy.AscensionSeedTests.Only_one_owned_seed_is_spent_and_old_gear_survives()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | — | no | 1 | — |
| Level | — | no | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterSpellBarLevel_1 (CharacterId) UNIQUE

## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Unity.Server/Managers/SpellChoices.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellChoices.cs#L59) — `Jondo.Unity.Server.Managers.SpellChoices.LoadFrom(long)` — `FROM CharacterSpellBarLevel`
- WRITE — [Jondo.Unity.Server/Managers/SpellChoices.cs:209](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellChoices.cs#L209) — `Jondo.Unity.Server.Managers.SpellChoices.SaveBarLevel(int)` — `INSERT INTO CharacterSpellBarLevel`
- WRITE — [Jondo.Unity.Server/Mods/AscensionMod.cs:154](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/AscensionMod.cs#L154) — `Jondo.Unity.Server.Mods.AscensionMod.Redeem(Microsoft.Data.Sqlite.SqliteConnection, long, long, int, int, long, System.Collections.Generic.IReadOnlyList<Jondo.Unity.Server.Mods.AscensionMod.Reward>, System.Collections.Generic.IReadOnlyList<(int Pair, int Spell)>)` — `INSERT OR REPLACE INTO CharacterSpellBarLevel`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:526](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L526) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS CharacterSpellBarLevel`
- DDL — [Jondo.Unity.Server.Tests/WeaponShortcutBarTests.cs:28](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/WeaponShortcutBarTests.cs#L28) — `Jondo.Unity.Server.Tests.WeaponShortcutBarTests.WeaponShortcutBarTests()` (test source; not executed) — `CREATE TABLE CharacterSpellBarLevel`
- DDL — [Jondo.Unity.Tests/Economy/AscensionSeedTests.cs:66](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/AscensionSeedTests.cs#L66) — `Jondo.Unity.Tests.Economy.AscensionSeedTests.Only_one_owned_seed_is_spent_and_old_gear_survives()` (test source; not executed) — `CREATE TABLE CharacterSpellBarLevel`
- DDL — [Jondo.Unity.Tests/Social/ShopRemodelTests.cs:35](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Social/ShopRemodelTests.cs#L35) — `Jondo.Unity.Tests.Social.ShopRemodelTests.Class_change_keeps_progression_scrolls_inventory_and_palettes_but_resets_class_state(int)` (test source; not executed) — `CREATE TABLE IF NOT EXISTS CharacterSpellBarLevel`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterSpellBarLevel");
SELECT COUNT(*) FROM "CharacterSpellBarLevel";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
