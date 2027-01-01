# KoliseoPodiums — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./koliseopodiums.json) | [all static SQL references](../references/koliseopodiums.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/KoliseoLadder.cs:295](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoLadder.cs#L295) — `Jondo.Unity.Server.Managers.KoliseoLadder.Open()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Season | INTEGER | yes | 1 | — |
| Mode | INTEGER | yes | 2 | — |
| Place | INTEGER | yes | 3 | — |
| CharacterId | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_KoliseoPodiums_1 (Season, Mode, Place) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Tests/Combat/KoliseoLadderTests.cs:60](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/KoliseoLadderTests.cs#L60) — `Jondo.Unity.Tests.Combat.KoliseoLadderTests.Podium_keeps_three_placed_legends_per_ranked_mode_across_worlds()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Season | — | no | — | — |
| Mode | — | no | — | — |
| Place | — | no | — | — |
| CharacterId | — | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (5)
- READ — [Jondo.Unity.Server/Managers/KoliseoLadder.cs:337](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoLadder.cs#L337) — `Jondo.Unity.Server.Managers.KoliseoLadder.Podium()` — `FROM KoliseoPodiums`
- WRITE — [Jondo.Unity.Server/Managers/KoliseoLadder.cs:315](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoLadder.cs#L315) — `Jondo.Unity.Server.Managers.KoliseoLadder.SavePodium(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, int, int)` — `INSERT INTO KoliseoPodiums`
- DDL — [Jondo.Unity.Server/Managers/KoliseoLadder.cs:295](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoLadder.cs#L295) — `Jondo.Unity.Server.Managers.KoliseoLadder.Open()` — `CREATE TABLE IF NOT EXISTS KoliseoPodiums`
- DDL — [Jondo.Unity.Tests/Combat/KoliseoLadderTests.cs:60](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/KoliseoLadderTests.cs#L60) — `Jondo.Unity.Tests.Combat.KoliseoLadderTests.Podium_keeps_three_placed_legends_per_ranked_mode_across_worlds()` (test source; not executed) — `CREATE TABLE KoliseoPodiums`
- READ — [Jondo.Unity.Tests/Combat/KoliseoLadderTests.cs:74](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/KoliseoLadderTests.cs#L74) — `Jondo.Unity.Tests.Combat.KoliseoLadderTests.Podium_keeps_three_placed_legends_per_ranked_mode_across_worlds()` (test source; not executed) — `FROM KoliseoPodiums`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("KoliseoPodiums");
SELECT COUNT(*) FROM "KoliseoPodiums";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
