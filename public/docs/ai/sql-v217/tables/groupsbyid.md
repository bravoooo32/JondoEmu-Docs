# GroupsById — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **test-only**. [JSON](./groupsbyid.json) | [all static SQL references](../references/groupsbyid.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Test fixture
- CREATE — [Jondo.Unity.Tests/World/MapMobTests.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MapMobTests.cs#L19) — `Jondo.Unity.Tests.World.MapMobTests.One_read_feeds_spawn_order_and_seeded_room_order_without_sharing_mutable_ids()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| MapId | INTEGER | no | — | — |
| MobId | INTEGER | no | — | — |
| CellId | INTEGER | no | — | — |
| Members | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (3)
- DDL — [Jondo.Unity.Tests/World/MapMobTests.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MapMobTests.cs#L19) — `Jondo.Unity.Tests.World.MapMobTests.One_read_feeds_spawn_order_and_seeded_room_order_without_sharing_mutable_ids()` (test source; not executed) — `CREATE TABLE GroupsById`
- WRITE — [Jondo.Unity.Tests/World/MapMobTests.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MapMobTests.cs#L20) — `Jondo.Unity.Tests.World.MapMobTests.One_read_feeds_spawn_order_and_seeded_room_order_without_sharing_mutable_ids()` (test source; not executed) — `INSERT INTO GroupsById`
- READ — [Jondo.Unity.Tests/World/MapMobTests.cs:26](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MapMobTests.cs#L26) — `Jondo.Unity.Tests.World.MapMobTests.One_read_feeds_spawn_order_and_seeded_room_order_without_sharing_mutable_ids()` (test source; not executed) — `FROM GroupsById`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("GroupsById");
SELECT COUNT(*) FROM "GroupsById";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
