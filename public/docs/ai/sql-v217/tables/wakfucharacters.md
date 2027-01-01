# WakfuCharacters — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfucharacters.json) | [all static SQL references](../references/wakfucharacters.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Characters/SqliteCharacters.cs:22](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Characters/SqliteCharacters.cs#L22) — `Jondo.Wakfu.Server.Characters.SqliteCharacters.SqliteCharacters(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| Name | TEXT | yes | — | — |
| Breed | INTEGER | yes | — | — |
| Appearance | BLOB | yes | — | — |
| World | INTEGER | yes | — | — |
| X | INTEGER | yes | — | — |
| Y | INTEGER | yes | — | — |
| Altitude | INTEGER | yes | — | — |
| Direction | INTEGER | yes | — | — |
| Experience | INTEGER | yes | — | — |
| Nation | INTEGER | yes | — | — |
| SortOrder | INTEGER | yes | — | — |
| IsNew | INTEGER | yes | — | — |
| Change | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuCharacters_1 (Name) UNIQUE

### Test fixture
- CREATE — [Jondo.Wakfu.Tests/AscensionTests.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Tests/AscensionTests.cs#L43) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | — | — |
| AccountId | INTEGER | no | — | — |
| Experience | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (17)
- READ — [Jondo.Wakfu.Server/Characters/SqliteCharacters.cs:76](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Characters/SqliteCharacters.cs#L76) — `Jondo.Wakfu.Server.Characters.SqliteCharacters.Where(string, long)` — `FROM WakfuCharacters`
- READ — [Jondo.Wakfu.Server/Characters/SqliteCharacters.cs:107](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Characters/SqliteCharacters.cs#L107) — `Jondo.Wakfu.Server.Characters.SqliteCharacters.Add(Jondo.Wakfu.Server.Characters.WakfuCharacter)` — `FROM WakfuCharacters`
- READ — [Jondo.Wakfu.Server/Characters/SqliteCharacters.cs:151](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Characters/SqliteCharacters.cs#L151) — `Jondo.Wakfu.Server.Characters.SqliteCharacters.IsTaken(string)` — `FROM WakfuCharacters`
- WRITE — [Jondo.Wakfu.Server/Characters/SqliteCharacters.cs:104](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Characters/SqliteCharacters.cs#L104) — `Jondo.Wakfu.Server.Characters.SqliteCharacters.Add(Jondo.Wakfu.Server.Characters.WakfuCharacter)` — `INSERT INTO WakfuCharacters`
- WRITE — [Jondo.Wakfu.Server/Characters/SqliteCharacters.cs:136](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Characters/SqliteCharacters.cs#L136) — `Jondo.Wakfu.Server.Characters.SqliteCharacters.Save(Jondo.Wakfu.Server.Characters.WakfuCharacter)` — `UPDATE WakfuCharacters`
- WRITE — [Jondo.Wakfu.Server/Characters/SqliteCharacters.cs:160](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Characters/SqliteCharacters.cs#L160) — `Jondo.Wakfu.Server.Characters.SqliteCharacters.Delete(long, long)` — `DELETE FROM WakfuCharacters`
- DDL — [Jondo.Wakfu.Server/Characters/SqliteCharacters.cs:22](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Characters/SqliteCharacters.cs#L22) — `Jondo.Wakfu.Server.Characters.SqliteCharacters.SqliteCharacters(string)` — `CREATE TABLE IF NOT EXISTS WakfuCharacters`
- DDL — [Jondo.Wakfu.Server/Characters/SqliteCharacters.cs:45](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Characters/SqliteCharacters.cs#L45) — `Jondo.Wakfu.Server.Characters.SqliteCharacters.SqliteCharacters(string)` — `ALTER TABLE WakfuCharacters`
- MIGRATION — [Jondo.Wakfu.Server/Characters/SqliteCharacters.cs:45](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Characters/SqliteCharacters.cs#L45) — `Jondo.Wakfu.Server.Characters.SqliteCharacters.SqliteCharacters(string)` — `ADD Change INTEGER NOT NULL DEFAULT 0`
- INDEX — [Jondo.Wakfu.Server/Characters/SqliteCharacters.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Characters/SqliteCharacters.cs#L38) — `Jondo.Wakfu.Server.Characters.SqliteCharacters.SqliteCharacters(string)` — `CREATE INDEX IF NOT EXISTS WakfuCharactersByAccount ON WakfuCharacters (AccountId)`
- DDL — [Jondo.Wakfu.Tests/AscensionTests.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Tests/AscensionTests.cs#L43) (test source; not executed) — `CREATE TABLE WakfuCharacters`
- WRITE — [Jondo.Wakfu.Tests/AscensionTests.cs:44](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Tests/AscensionTests.cs#L44) (test source; not executed) — `INSERT INTO WakfuCharacters`
- READ — [Jondo.Wakfu.Tests/AscensionTests.cs:66](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Tests/AscensionTests.cs#L66) (test source; not executed) — `FROM WakfuCharacters`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuCharacters");
SELECT COUNT(*) FROM "WakfuCharacters";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
