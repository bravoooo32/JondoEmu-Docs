# CharacterCardSettings — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./charactercardsettings.json) | [all static SQL references](../references/charactercardsettings.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/PlayerCardPrivacy.cs:15](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/PlayerCardPrivacy.cs#L15) — `Jondo.Unity.Server.Managers.PlayerCardPrivacy.Initialize(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Visibility | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Managers/PlayerCardPrivacy.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/PlayerCardPrivacy.cs#L55) — `Jondo.Unity.Server.Managers.PlayerCardPrivacy.Read(Microsoft.Data.Sqlite.SqliteConnection, long)` — `FROM CharacterCardSettings`
- WRITE — [Jondo.Unity.Server/Managers/PlayerCardPrivacy.cs:64](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/PlayerCardPrivacy.cs#L64) — `Jondo.Unity.Server.Managers.PlayerCardPrivacy.Save(Microsoft.Data.Sqlite.SqliteConnection, long, int)` — `INSERT INTO CharacterCardSettings`
- DDL — [Jondo.Unity.Server/Managers/PlayerCardPrivacy.cs:15](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/PlayerCardPrivacy.cs#L15) — `Jondo.Unity.Server.Managers.PlayerCardPrivacy.Initialize(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS CharacterCardSettings`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterCardSettings");
SELECT COUNT(*) FROM "CharacterCardSettings";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
