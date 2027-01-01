# AccountAppearanceUnlocks — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./accountappearanceunlocks.json) | [all static SQL references](../references/accountappearanceunlocks.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/AppearanceUnlocks.cs:119](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AppearanceUnlocks.cs#L119) — `Jondo.Unity.Server.Managers.AppearanceUnlocks.EnsureTable()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | yes | 1 | — |
| Kind | INTEGER | yes | 2 | — |
| Id | INTEGER | yes | 3 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_AccountAppearanceUnlocks_1 (AccountId, Kind, Id) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/AppearanceUnlocks.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AppearanceUnlocks.cs#L55) — `Jondo.Unity.Server.Managers.AppearanceUnlocks.All(long, Jondo.Unity.Server.Managers.AppearanceUnlocks.Kind)` — `FROM AccountAppearanceUnlocks`
- WRITE — [Jondo.Unity.Server/Managers/AppearanceUnlocks.cs:79](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AppearanceUnlocks.cs#L79) — `Jondo.Unity.Server.Managers.AppearanceUnlocks.Add(long, Jondo.Unity.Server.Managers.AppearanceUnlocks.Kind, System.Collections.Generic.IEnumerable<int>)` — `INSERT OR IGNORE INTO AccountAppearanceUnlocks`
- WRITE — [Jondo.Unity.Server/Managers/AppearanceUnlocks.cs:101](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AppearanceUnlocks.cs#L101) — `Jondo.Unity.Server.Managers.AppearanceUnlocks.Forget(long)` — `DELETE FROM AccountAppearanceUnlocks`
- DDL — [Jondo.Unity.Server/Managers/AppearanceUnlocks.cs:119](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AppearanceUnlocks.cs#L119) — `Jondo.Unity.Server.Managers.AppearanceUnlocks.EnsureTable()` — `CREATE TABLE IF NOT EXISTS AccountAppearanceUnlocks`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AccountAppearanceUnlocks");
SELECT COUNT(*) FROM "AccountAppearanceUnlocks";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
