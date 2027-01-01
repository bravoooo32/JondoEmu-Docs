# AccountContacts — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./accountcontacts.json) | [all static SQL references](../references/accountcontacts.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/ContactBook.cs:236](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ContactBook.cs#L236) — `Jondo.Unity.Server.Managers.ContactBook.EnsureTable()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | yes | 1 | — |
| OtherId | INTEGER | yes | 2 | — |
| Kind | INTEGER | yes | 3 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_AccountContacts_1 (AccountId, OtherId, Kind) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:68](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L68) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | yes | 1 | — |
| OtherId | INTEGER | yes | 2 | — |
| Kind | INTEGER | yes | 3 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_AccountContacts_1 (AccountId, OtherId, Kind) UNIQUE

## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Unity.Server/Managers/ContactBook.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ContactBook.cs#L38) — `Jondo.Unity.Server.Managers.ContactBook.ListedBy(long)` — `FROM AccountContacts`
- READ — [Jondo.Unity.Server/Managers/ContactBook.cs:214](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ContactBook.cs#L214) — `Jondo.Unity.Server.Managers.ContactBook.Read(long, int)` — `FROM AccountContacts`
- WRITE — [Jondo.Unity.Server/Managers/ContactBook.cs:77](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ContactBook.cs#L77) — `Jondo.Unity.Server.Managers.ContactBook.Add(long, long, int)` — `INSERT OR IGNORE INTO AccountContacts`
- WRITE — [Jondo.Unity.Server/Managers/ContactBook.cs:99](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ContactBook.cs#L99) — `Jondo.Unity.Server.Managers.ContactBook.Remove(long, long, int)` — `DELETE FROM AccountContacts`
- DDL — [Jondo.Unity.Server/Managers/ContactBook.cs:236](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ContactBook.cs#L236) — `Jondo.Unity.Server.Managers.ContactBook.EnsureTable()` — `CREATE TABLE IF NOT EXISTS AccountContacts`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:68](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L68) (test source; not executed) — `CREATE TABLE AccountContacts`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:114](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L114) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.World(string, string, int)` (test source; not executed) — `INSERT INTO AccountContacts`
- READ — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:193](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L193) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.The_first_world_comes_as_it_is_and_only_once()` (test source; not executed) — `FROM AccountContacts`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AccountContacts");
SELECT COUNT(*) FROM "AccountContacts";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
