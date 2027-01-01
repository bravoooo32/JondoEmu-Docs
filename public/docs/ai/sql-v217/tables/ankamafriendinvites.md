# AnkamaFriendInvites — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./ankamafriendinvites.json) | [all static SQL references](../references/ankamafriendinvites.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/AnkamaFriends.cs:136](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AnkamaFriends.cs#L136) — `Jondo.Unity.Server.Managers.AnkamaFriends.EnsureTables()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| InviterId | INTEGER | yes | 1 | — |
| RecipientId | INTEGER | yes | 2 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_AnkamaFriendInvites_1 (InviterId, RecipientId) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/AnkamaFriends.cs:56](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AnkamaFriends.cs#L56) — `Jondo.Unity.Server.Managers.AnkamaFriends.InvitesOf(long)` — `FROM AnkamaFriendInvites`
- WRITE — [Jondo.Unity.Server/Managers/AnkamaFriends.cs:76](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AnkamaFriends.cs#L76) — `Jondo.Unity.Server.Managers.AnkamaFriends.Invite(long, long)` — `INSERT OR IGNORE INTO AnkamaFriendInvites`
- WRITE — [Jondo.Unity.Server/Managers/AnkamaFriends.cs:81](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AnkamaFriends.cs#L81) — `Jondo.Unity.Server.Managers.AnkamaFriends.Withdraw(long, long)` — `DELETE FROM AnkamaFriendInvites`
- DDL — [Jondo.Unity.Server/Managers/AnkamaFriends.cs:136](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AnkamaFriends.cs#L136) — `Jondo.Unity.Server.Managers.AnkamaFriends.EnsureTables()` — `CREATE TABLE IF NOT EXISTS AnkamaFriendInvites`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AnkamaFriendInvites");
SELECT COUNT(*) FROM "AnkamaFriendInvites";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
