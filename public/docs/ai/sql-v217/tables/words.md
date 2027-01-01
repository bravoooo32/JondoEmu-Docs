# Words — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **test-only**. [JSON](./words.json) | [all static SQL references](../references/words.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Test fixture
- CREATE — [Jondo.Unity.Tests/World/NpcReplyTextTests.cs:18](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/NpcReplyTextTests.cs#L18) — `Jondo.Unity.Tests.World.NpcReplyTextTests.One_scan_preserves_sqlite_like_and_returns_every_matching_key()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Key | TEXT | no | — | — |
| Text | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/World/SpellPairLoadingTests.cs:21](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SpellPairLoadingTests.cs#L21) — `Jondo.Unity.Tests.World.SpellPairLoadingTests.Only_referenced_names_are_read_including_unreleased_variants()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Key | TEXT | no | 1 | — |
| Text | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Words_1 (Key) UNIQUE

## Static SQL read/write/migration candidates (7)
- DDL — [Jondo.Unity.Tests/World/NpcReplyTextTests.cs:18](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/NpcReplyTextTests.cs#L18) — `Jondo.Unity.Tests.World.NpcReplyTextTests.One_scan_preserves_sqlite_like_and_returns_every_matching_key()` (test source; not executed) — `CREATE TABLE Words`
- WRITE — [Jondo.Unity.Tests/World/NpcReplyTextTests.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/NpcReplyTextTests.cs#L19) — `Jondo.Unity.Tests.World.NpcReplyTextTests.One_scan_preserves_sqlite_like_and_returns_every_matching_key()` (test source; not executed) — `INSERT INTO Words`
- READ — [Jondo.Unity.Tests/World/NpcReplyTextTests.cs:26](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/NpcReplyTextTests.cs#L26) — `Jondo.Unity.Tests.World.NpcReplyTextTests.One_scan_preserves_sqlite_like_and_returns_every_matching_key()` (test source; not executed) — `FROM Words`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Words");
SELECT COUNT(*) FROM "Words";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
