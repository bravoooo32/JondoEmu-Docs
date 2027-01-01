# CharacterFollowedQuests — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characterfollowedquests.json) | [all static SQL references](../references/characterfollowedquests.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/FollowedQuests.cs:127](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/FollowedQuests.cs#L127) — `Jondo.Unity.Server.Managers.FollowedQuests.EnsureTable()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| QuestId | INTEGER | yes | 2 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterFollowedQuests_1 (CharacterId, QuestId) UNIQUE

## Static SQL read/write/migration candidates (6)
- READ — [Jondo.Unity.Server/Managers/FollowedQuests.cs:41](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/FollowedQuests.cs#L41) — `Jondo.Unity.Server.Managers.FollowedQuests.Of(long)` — `FROM CharacterFollowedQuests`
- WRITE — [Jondo.Unity.Server/Managers/FollowedQuests.cs:54](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/FollowedQuests.cs#L54) — `Jondo.Unity.Server.Managers.FollowedQuests.Follow(long, int)` — `INSERT OR IGNORE INTO CharacterFollowedQuests`
- WRITE — [Jondo.Unity.Server/Managers/FollowedQuests.cs:57](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/FollowedQuests.cs#L57) — `Jondo.Unity.Server.Managers.FollowedQuests.Unfollow(long, int)` — `DELETE FROM CharacterFollowedQuests`
- WRITE — [Jondo.Unity.Server/Managers/FollowedQuests.cs:78](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/FollowedQuests.cs#L78) — `Jondo.Unity.Server.Managers.FollowedQuests.Order(long, System.Collections.Generic.IReadOnlyList<int>)` — `DELETE FROM CharacterFollowedQuests`
- DDL — [Jondo.Unity.Server/Managers/FollowedQuests.cs:127](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/FollowedQuests.cs#L127) — `Jondo.Unity.Server.Managers.FollowedQuests.EnsureTable()` — `CREATE TABLE IF NOT EXISTS CharacterFollowedQuests`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterFollowedQuests");
SELECT COUNT(*) FROM "CharacterFollowedQuests";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
