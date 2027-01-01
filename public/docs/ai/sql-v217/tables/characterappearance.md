# CharacterAppearance — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./characterappearance.json) | [all static SQL references](../references/characterappearance.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| Slot | INTEGER | yes | 2 | — |
| Uid | INTEGER | yes | — | — |
| Gid | INTEGER | yes | — | — |
| Hidden | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterAppearance_1 (CharacterId, Slot) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Wardrobe.cs:41](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Wardrobe.cs#L41) — `Jondo.Unity.Server.Managers.Wardrobe.Initialize()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| Slot | INTEGER | yes | 2 | — |
| Uid | INTEGER | yes | — | — |
| Gid | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterAppearance_1 (CharacterId, Slot) UNIQUE

## Static SQL read/write/migration candidates (9)
- READ — [Jondo.Unity.Server/Managers/Wardrobe.cs:358](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Wardrobe.cs#L358) — `Jondo.Unity.Server.Managers.Wardrobe.AppearanceOf(long)` — `FROM CharacterAppearance`
- WRITE — [Jondo.Unity.Server/Managers/Wardrobe.cs:386](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Wardrobe.cs#L386) — `Jondo.Unity.Server.Managers.Wardrobe.Wear(long, int, long, int)` — `INSERT INTO CharacterAppearance`
- WRITE — [Jondo.Unity.Server/Managers/Wardrobe.cs:419](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Wardrobe.cs#L419) — `Jondo.Unity.Server.Managers.Wardrobe.SetHidden(long, int, bool)` — `INSERT INTO CharacterAppearance`
- WRITE — [Jondo.Unity.Server/Managers/Wardrobe.cs:422](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Wardrobe.cs#L422) — `Jondo.Unity.Server.Managers.Wardrobe.SetHidden(long, int, bool)` — `DELETE FROM CharacterAppearance`
- DDL — [Jondo.Unity.Server/Managers/Wardrobe.cs:41](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Wardrobe.cs#L41) — `Jondo.Unity.Server.Managers.Wardrobe.Initialize()` — `CREATE TABLE IF NOT EXISTS CharacterAppearance`
- DDL — [Jondo.Unity.Server/Managers/Wardrobe.cs:57](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Wardrobe.cs#L57) — `Jondo.Unity.Server.Managers.Wardrobe.Initialize()` — `ALTER TABLE CharacterAppearance`
- MIGRATION — [Jondo.Unity.Server/Managers/Wardrobe.cs:57](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Wardrobe.cs#L57) — `Jondo.Unity.Server.Managers.Wardrobe.Initialize()` — `ADD Hidden INTEGER NOT NULL DEFAULT 0`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterAppearance");
SELECT COUNT(*) FROM "CharacterAppearance";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
