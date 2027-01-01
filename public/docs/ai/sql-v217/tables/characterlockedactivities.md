# CharacterLockedActivities — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characterlockedactivities.json) | [all static SQL references](../references/characterlockedactivities.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/ActivitySuggestions.cs:163](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ActivitySuggestions.cs#L163) — `Jondo.Unity.Server.Managers.ActivitySuggestions.EnsureTable()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| ActivityId | INTEGER | yes | 2 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterLockedActivities_1 (CharacterId, ActivityId) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/ActivitySuggestions.cs:122](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ActivitySuggestions.cs#L122) — `Jondo.Unity.Server.Managers.ActivitySuggestions.LockedBy(long)` — `FROM CharacterLockedActivities`
- WRITE — [Jondo.Unity.Server/Managers/ActivitySuggestions.cs:143](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ActivitySuggestions.cs#L143) — `Jondo.Unity.Server.Managers.ActivitySuggestions.SetLocked(long, int, bool)` — `INSERT OR IGNORE INTO CharacterLockedActivities`
- WRITE — [Jondo.Unity.Server/Managers/ActivitySuggestions.cs:144](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ActivitySuggestions.cs#L144) — `Jondo.Unity.Server.Managers.ActivitySuggestions.SetLocked(long, int, bool)` — `DELETE FROM CharacterLockedActivities`
- DDL — [Jondo.Unity.Server/Managers/ActivitySuggestions.cs:163](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ActivitySuggestions.cs#L163) — `Jondo.Unity.Server.Managers.ActivitySuggestions.EnsureTable()` — `CREATE TABLE IF NOT EXISTS CharacterLockedActivities`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterLockedActivities");
SELECT COUNT(*) FROM "CharacterLockedActivities";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
