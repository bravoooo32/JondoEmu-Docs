# CharacterEnergy — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./characterenergy.json) | [all static SQL references](../references/characterenergy.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Energy | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Energy.cs:120](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Energy.cs#L120) — `Jondo.Unity.Server.Managers.Energy.EnsureTable()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Energy | INTEGER | yes | — | — |
| UpdatedUtc | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/Combat/DefeatTests.cs:131](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/DefeatTests.cs#L131) — `Jondo.Unity.Tests.Combat.DefeatTests.ForgetEnergy()` (test source; not executed)

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (7)
- READ — [Jondo.Unity.Server/Managers/Energy.cs:94](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Energy.cs#L94) — `Jondo.Unity.Server.Managers.Energy.Read(long)` — `FROM CharacterEnergy`
- WRITE — [Jondo.Unity.Server/Managers/Energy.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Energy.cs#L70) — `Jondo.Unity.Server.Managers.Energy.Set(long, int)` — `INSERT INTO CharacterEnergy`
- DDL — [Jondo.Unity.Server/Managers/Energy.cs:120](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Energy.cs#L120) — `Jondo.Unity.Server.Managers.Energy.EnsureTable()` — `CREATE TABLE IF NOT EXISTS CharacterEnergy`
- DDL — [Jondo.Unity.Server/Managers/Energy.cs:139](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Energy.cs#L139) — `Jondo.Unity.Server.Managers.Energy.EnsureTable()` — `ALTER TABLE CharacterEnergy`
- MIGRATION — [Jondo.Unity.Server/Managers/Energy.cs:139](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Energy.cs#L139) — `Jondo.Unity.Server.Managers.Energy.EnsureTable()` — `ADD UpdatedUtc INTEGER`
- DDL — [Jondo.Unity.Tests/Combat/DefeatTests.cs:131](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/DefeatTests.cs#L131) — `Jondo.Unity.Tests.Combat.DefeatTests.ForgetEnergy()` (test source; not executed) — `CREATE TABLE IF NOT EXISTS CharacterEnergy`
- WRITE — [Jondo.Unity.Tests/Combat/DefeatTests.cs:132](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/DefeatTests.cs#L132) — `Jondo.Unity.Tests.Combat.DefeatTests.ForgetEnergy()` (test source; not executed) — `DELETE FROM CharacterEnergy`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterEnergy");
SELECT COUNT(*) FROM "CharacterEnergy";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
