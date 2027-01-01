# CharacterOutfits — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characteroutfits.json) | [all static SQL references](../references/characteroutfits.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Outfits.cs:54](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Outfits.cs#L54) — `Jondo.Unity.Server.Managers.Outfits.Initialize()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Uuid | TEXT | no | 1 | — |
| CharacterId | INTEGER | yes | — | — |
| Number | INTEGER | yes | — | — |
| Name | TEXT | yes | — | '' |
| Icon | INTEGER | yes | — | -1 |
| Favorite | INTEGER | yes | — | 0 |
| Created | TEXT | yes | — | — |
| Look | TEXT | yes | — | '' |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterOutfits_1 (Uuid) UNIQUE

## Static SQL read/write/migration candidates (7)
- READ — [Jondo.Unity.Server/Managers/Outfits.cs:217](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Outfits.cs#L217) — `Jondo.Unity.Server.Managers.Outfits.Read(long)` — `FROM CharacterOutfits`
- WRITE — [Jondo.Unity.Server/Managers/Outfits.cs:146](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Outfits.cs#L146) — `Jondo.Unity.Server.Managers.Outfits.Update(long, string, string, int, bool)` — `UPDATE CharacterOutfits`
- WRITE — [Jondo.Unity.Server/Managers/Outfits.cs:156](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Outfits.cs#L156) — `Jondo.Unity.Server.Managers.Outfits.Delete(long, string)` — `DELETE FROM CharacterOutfits`
- WRITE — [Jondo.Unity.Server/Managers/Outfits.cs:239](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Outfits.cs#L239) — `Jondo.Unity.Server.Managers.Outfits.Insert(long, Jondo.Unity.Server.Managers.Outfits.Outfit)` — `INSERT INTO CharacterOutfits`
- DDL — [Jondo.Unity.Server/Managers/Outfits.cs:54](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Outfits.cs#L54) — `Jondo.Unity.Server.Managers.Outfits.Initialize()` — `CREATE TABLE IF NOT EXISTS CharacterOutfits`
- WRITE — [Jondo.Unity.Tests/Sessions/CharacterCreationAppearanceTests.cs:111](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Sessions/CharacterCreationAppearanceTests.cs#L111) — `Jondo.Unity.Tests.Sessions.CharacterCreationAppearanceTests.Creation_persists_sex_and_palette_and_reuses_them_in_client_packets(int, int, int, long, long)` (test source; not executed) — `DELETE FROM CharacterOutfits`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterOutfits");
SELECT COUNT(*) FROM "CharacterOutfits";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
