# SpellLevels — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./spelllevels.json) | [all static SQL references](../references/spelllevels.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| SpellId | INTEGER | no | — | — |
| Grade | INTEGER | no | — | — |
| MinPlayerLevel | INTEGER | no | — | — |
| APCost | INTEGER | no | — | — |
| MinRange | INTEGER | no | — | — |
| MaxRange | INTEGER | no | — | — |
| CastInLine | INTEGER | no | — | — |
| MaxCastPerTurn | INTEGER | no | — | — |
| MaxCastPerTarget | INTEGER | no | — | — |
| EffectsJson | TEXT | no | — | — |
| Flags | INTEGER | no | — | 0 |
| CastInDiagonal | INTEGER | no | — | 0 |
| CastTestLos | INTEGER | no | — | 1 |
| NeedFreeCell | INTEGER | no | — | 0 |
| NeedTakenCell | INTEGER | no | — | 0 |
| HideEffects | INTEGER | no | — | 0 |
| CriticalHitProbability | INTEGER | no | — | 0 |
| InitialCooldown | INTEGER | no | — | 0 |
| GlobalCooldown | INTEGER | no | — | 0 |
| MinCastInterval | INTEGER | no | — | 0 |
| MaxStack | INTEGER | no | — | 0 |
| SpellBreed | INTEGER | no | — | 0 |
| StatesCriterion | TEXT | no | — | — |
| CriticalEffectsJson | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: idx_spelllevels_nivel (SpellId, MinPlayerLevel); idx_spelllevels_hechizo (SpellId, Grade)

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:684](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L684) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| SpellId | INTEGER | no | — | — |
| Grade | INTEGER | no | — | — |
| MinPlayerLevel | INTEGER | no | — | — |
| APCost | INTEGER | no | — | — |
| MinRange | INTEGER | no | — | — |
| MaxRange | INTEGER | no | — | — |
| CastInLine | INTEGER | no | — | — |
| MaxCastPerTurn | INTEGER | no | — | — |
| MaxCastPerTarget | INTEGER | no | — | — |
| EffectsJson | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (33)
- READ — [Jondo.Unity.Server/Handlers/FightHandler.cs:11456](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L11456) — `Jondo.Unity.Server.Handlers.FightHandler.SeVaAlCruzarlo(Jondo.Unity.World.Fights.Buff)` — `FROM SpellLevels`
- READ — [Jondo.Unity.Server/Handlers/FightHandler.cs:11471](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L11471) — `Jondo.Unity.Server.Handlers.FightHandler.SeVaAlCruzarlo(Jondo.Unity.World.Fights.Buff)` — `FROM SpellLevels`
- READ — [Jondo.Unity.Server/Handlers/FightHandler.cs:15441](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15441) — `Jondo.Unity.Server.Handlers.FightHandler.LimitesDe(int, int)` — `FROM SpellLevels`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:4675](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L4675) — `Jondo.Unity.Server.DatabaseManager.EnsureSpellsSeeded(Microsoft.Data.Sqlite.SqliteConnection)` — `INSERT OR REPLACE INTO SpellLevels`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:684](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L684) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE TABLE IF NOT EXISTS SpellLevels`
- INDEX — [Jondo.Unity.Server/Managers/DatabaseManager.cs:637](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L637) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE INDEX IF NOT EXISTS idx_spelllevels_hechizo ON SpellLevels(SpellId, Grade)`
- INDEX — [Jondo.Unity.Server/Managers/DatabaseManager.cs:638](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L638) — `Jondo.Unity.Server.DatabaseManager.Initialize(Jondo.Unity.Server.MapManager.CellPreload?)` — `CREATE INDEX IF NOT EXISTS idx_spelllevels_nivel ON SpellLevels(SpellId, MinPlayerLevel)`
- READ — [Jondo.Unity.Tests/Combat/ChallengeInvalidationTests.cs:202](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/ChallengeInvalidationTests.cs#L202) — `Jondo.Unity.Tests.Combat.ChallengeInvalidationTests.Every_2877_row_of_the_data_fails_the_challenge_it_names()` (test source; not executed) — `FROM SpellLevels`
- READ — [Jondo.Unity.Tests/Combat/DreamSpellTests.cs:87](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/DreamSpellTests.cs#L87) — `Jondo.Unity.Tests.Combat.DreamSpellTests.GradeOneOf(int)` (test source; not executed) — `FROM SpellLevels`
- READ — [Jondo.Unity.Tests/Combat/ShieldTests.cs:72](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/ShieldTests.cs#L72) — `Jondo.Unity.Tests.Combat.ShieldTests.Every_catalogue_shield_row_works_at_every_spell_grade()` (test source; not executed) — `FROM SpellLevels`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("SpellLevels");
SELECT COUNT(*) FROM "SpellLevels";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
