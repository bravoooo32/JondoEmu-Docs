# CharacterPendingChanges — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characterpendingchanges.json) | [all static SQL references](../references/characterpendingchanges.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/CharacterRemodel.cs:317](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterRemodel.cs#L317) — `Jondo.Unity.Server.Managers.CharacterRemodel.EnsureTable(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Change | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/CharacterRemodel.cs:289](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterRemodel.cs#L289) — `Jondo.Unity.Server.Managers.CharacterRemodel.PendingOf(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, long)` — `FROM CharacterPendingChanges`
- WRITE — [Jondo.Unity.Server/Managers/CharacterRemodel.cs:76](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterRemodel.cs#L76) — `Jondo.Unity.Server.Managers.CharacterRemodel.RequestAndSpend(long, long, long, int, Jondo.Unity.Server.Managers.CharacterRemodel.Change, int)` — `INSERT OR IGNORE INTO CharacterPendingChanges`
- WRITE — [Jondo.Unity.Server/Managers/CharacterRemodel.cs:280](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterRemodel.cs#L280) — `Jondo.Unity.Server.Managers.CharacterRemodel.Clear(long)` — `DELETE FROM CharacterPendingChanges`
- DDL — [Jondo.Unity.Server/Managers/CharacterRemodel.cs:317](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterRemodel.cs#L317) — `Jondo.Unity.Server.Managers.CharacterRemodel.EnsureTable(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS CharacterPendingChanges`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterPendingChanges");
SELECT COUNT(*) FROM "CharacterPendingChanges";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
