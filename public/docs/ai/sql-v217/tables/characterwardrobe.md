# CharacterWardrobe — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./characterwardrobe.json) | [all static SQL references](../references/characterwardrobe.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| TitleId | INTEGER | yes | — | 0 |
| OrnamentId | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Wardrobe.cs:36](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Wardrobe.cs#L36) — `Jondo.Unity.Server.Managers.Wardrobe.Initialize()`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (25)
- READ — [Jondo.Unity.Server/Managers/Outfits.cs:94](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Outfits.cs#L94) — `Jondo.Unity.Server.Managers.Outfits.EquippedOf(long)` — `FROM CharacterWardrobe`
- READ — [Jondo.Unity.Server/Managers/Titles.cs:68](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Titles.cs#L68) — `Jondo.Unity.Server.Managers.Titles.InitializeOwnership()` — `FROM CharacterWardrobe`
- READ — [Jondo.Unity.Server/Managers/Wardrobe.cs:146](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Wardrobe.cs#L146) — `Jondo.Unity.Server.Managers.Wardrobe.Of(long)` — `FROM CharacterWardrobe`
- WRITE — [Jondo.Unity.Server/Managers/CharacterRemodel.cs:221](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterRemodel.cs#L221) — `Jondo.Unity.Server.Managers.CharacterRemodel.Apply(long, int, long, Jondo.Unity.Protocol.Game.CharacterRemodelingInformation)` — `INSERT INTO CharacterWardrobe`
- WRITE — [Jondo.Unity.Server/Managers/Outfits.cs:176](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Outfits.cs#L176) — `Jondo.Unity.Server.Managers.Outfits.Equip(Jondo.Unity.Server.DbCharacter, string, System.Func<int, bool>)` — `INSERT INTO CharacterWardrobe`
- WRITE — [Jondo.Unity.Server/Managers/Wardrobe.cs:305](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Wardrobe.cs#L305) — `Jondo.Unity.Server.Managers.Wardrobe.SaveCardJobs(long, System.Collections.Generic.IEnumerable<int>)` — `INSERT INTO CharacterWardrobe`
- DDL — [Jondo.Unity.Server/Managers/Outfits.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Outfits.cs#L70) — `Jondo.Unity.Server.Managers.Outfits.Initialize()` — `ALTER TABLE CharacterWardrobe`
- DDL — [Jondo.Unity.Server/Managers/Wardrobe.cs:36](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Wardrobe.cs#L36) — `Jondo.Unity.Server.Managers.Wardrobe.Initialize()` — `CREATE TABLE IF NOT EXISTS CharacterWardrobe`
- DDL — [Jondo.Unity.Server/Managers/Wardrobe.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Wardrobe.cs#L70) — `Jondo.Unity.Server.Managers.Wardrobe.Initialize()` — `ALTER TABLE CharacterWardrobe`
- MIGRATION — [Jondo.Unity.Server/Managers/Outfits.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Outfits.cs#L70) — `Jondo.Unity.Server.Managers.Outfits.Initialize()` — `ADD EquippedOutfit TEXT NOT NULL DEFAULT ''`
- MIGRATION — [Jondo.Unity.Server/Managers/Wardrobe.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Wardrobe.cs#L70) — `Jondo.Unity.Server.Managers.Wardrobe.Initialize()` — `ADD CardBackground INTEGER NOT NULL DEFAULT 0`
- MIGRATION — [Jondo.Unity.Server/Managers/Wardrobe.cs:83](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Wardrobe.cs#L83) — `Jondo.Unity.Server.Managers.Wardrobe.Initialize()` — `ADD CardJobs TEXT NOT NULL DEFAULT ''`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterWardrobe");
SELECT COUNT(*) FROM "CharacterWardrobe";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
