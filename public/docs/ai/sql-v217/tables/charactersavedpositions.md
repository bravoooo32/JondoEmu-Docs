# CharacterSavedPositions — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./charactersavedpositions.json) | [all static SQL references](../references/charactersavedpositions.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/SavedPositions.cs:100](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SavedPositions.cs#L100) — `Jondo.Unity.Server.Managers.SavedPositions.EnsureTable()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| MapId | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/SavedPositions.cs:40](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SavedPositions.cs#L40) — `Jondo.Unity.Server.Managers.SavedPositions.Of(long)` — `FROM CharacterSavedPositions`
- WRITE — [Jondo.Unity.Server/Managers/SavedPositions.cs:61](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SavedPositions.cs#L61) — `Jondo.Unity.Server.Managers.SavedPositions.Save(long, long)` — `INSERT OR REPLACE INTO CharacterSavedPositions`
- WRITE — [Jondo.Unity.Server/Managers/SavedPositions.cs:81](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SavedPositions.cs#L81) — `Jondo.Unity.Server.Managers.SavedPositions.Forget(long)` — `DELETE FROM CharacterSavedPositions`
- DDL — [Jondo.Unity.Server/Managers/SavedPositions.cs:100](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SavedPositions.cs#L100) — `Jondo.Unity.Server.Managers.SavedPositions.EnsureTable()` — `CREATE TABLE IF NOT EXISTS CharacterSavedPositions`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterSavedPositions");
SELECT COUNT(*) FROM "CharacterSavedPositions";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
