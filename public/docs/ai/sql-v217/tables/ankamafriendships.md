# AnkamaFriendships — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./ankamafriendships.json) | [all static SQL references](../references/ankamafriendships.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/AnkamaFriends.cs:132](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AnkamaFriends.cs#L132) — `Jondo.Unity.Server.Managers.AnkamaFriends.EnsureTables()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | yes | 1 | — |
| FriendId | INTEGER | yes | 2 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_AnkamaFriendships_1 (AccountId, FriendId) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/AnkamaFriends.cs:30](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AnkamaFriends.cs#L30) — `Jondo.Unity.Server.Managers.AnkamaFriends.FriendsOf(long)` — `FROM AnkamaFriendships`
- WRITE — [Jondo.Unity.Server/Managers/AnkamaFriends.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AnkamaFriends.cs#L38) — `Jondo.Unity.Server.Managers.AnkamaFriends.Befriend(long, long)` — `INSERT OR IGNORE INTO AnkamaFriendships`
- WRITE — [Jondo.Unity.Server/Managers/AnkamaFriends.cs:44](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AnkamaFriends.cs#L44) — `Jondo.Unity.Server.Managers.AnkamaFriends.Unfriend(long, long)` — `DELETE FROM AnkamaFriendships`
- DDL — [Jondo.Unity.Server/Managers/AnkamaFriends.cs:132](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AnkamaFriends.cs#L132) — `Jondo.Unity.Server.Managers.AnkamaFriends.EnsureTables()` — `CREATE TABLE IF NOT EXISTS AnkamaFriendships`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AnkamaFriendships");
SELECT COUNT(*) FROM "AnkamaFriendships";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
