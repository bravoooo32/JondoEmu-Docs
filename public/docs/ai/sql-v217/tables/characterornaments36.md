# CharacterOrnaments36 — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characterornaments36.json) | [all static SQL references](../references/characterornaments36.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/EarnedWardrobe.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EarnedWardrobe.cs#L34) — `Jondo.Unity.Server.Managers.EarnedWardrobe.Grant(long, System.Collections.Generic.IEnumerable<int>)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Ornament | INTEGER | no | 2 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterOrnaments36_1 (CharacterId, Ornament) UNIQUE

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Managers/EarnedWardrobe.cs:91](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EarnedWardrobe.cs#L91) — `Jondo.Unity.Server.Managers.EarnedWardrobe.Read(Microsoft.Data.Sqlite.SqliteConnection, long, System.DateTimeOffset)` — `FROM CharacterOrnaments36`
- WRITE — [Jondo.Unity.Server/Managers/EarnedWardrobe.cs:37](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EarnedWardrobe.cs#L37) — `Jondo.Unity.Server.Managers.EarnedWardrobe.Grant(long, System.Collections.Generic.IEnumerable<int>)` — `INSERT OR IGNORE INTO CharacterOrnaments36`
- DDL — [Jondo.Unity.Server/Managers/EarnedWardrobe.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EarnedWardrobe.cs#L34) — `Jondo.Unity.Server.Managers.EarnedWardrobe.Grant(long, System.Collections.Generic.IEnumerable<int>)` — `CREATE TABLE IF NOT EXISTS CharacterOrnaments36`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterOrnaments36");
SELECT COUNT(*) FROM "CharacterOrnaments36";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
