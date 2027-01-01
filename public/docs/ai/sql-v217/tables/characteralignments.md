# CharacterAlignments — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characteralignments.json) | [all static SQL references](../references/characteralignments.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/AlignmentBook.cs:93](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AlignmentBook.cs#L93) — `Jondo.Unity.Server.Managers.AlignmentBook.EnsureTable(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Side | INTEGER | yes | — | — |
| Grade | INTEGER | yes | — | 0 |
| ChangedMs | INTEGER | yes | — | 0 |
| Pvp | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:65](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L65) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Side | INTEGER | yes | — | — |
| Grade | INTEGER | yes | — | 0 |
| ChangedMs | INTEGER | yes | — | 0 |
| Pvp | INTEGER | yes | — | 0 |
| Honour | INTEGER | yes | — | 0 |
| Dishonour | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (14)
- READ — [Jondo.Unity.Server/Managers/AlignmentBook.cs:30](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AlignmentBook.cs#L30) — `Jondo.Unity.Server.Managers.AlignmentBook.Minority()` — `FROM CharacterAlignments`
- READ — [Jondo.Unity.Server/Managers/AlignmentBook.cs:121](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AlignmentBook.cs#L121) — `Jondo.Unity.Server.Managers.AlignmentBook.Read(long)` — `FROM CharacterAlignments`
- READ — [Jondo.Unity.Server/Mods/AlignmentWorld.cs:28](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/AlignmentWorld.cs#L28) — `Jondo.Unity.Server.Mods.AlignmentWorld.FindPvpCharacters(int, int)` — `FROM CharacterAlignments`
- WRITE — [Jondo.Unity.Server/Managers/AlignmentBook.cs:144](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AlignmentBook.cs#L144) — `Jondo.Unity.Server.Managers.AlignmentBook.Store(long, Jondo.Unity.Server.Managers.Alignments.Alignment)` — `INSERT INTO CharacterAlignments`
- DDL — [Jondo.Unity.Server/Managers/AlignmentBook.cs:93](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AlignmentBook.cs#L93) — `Jondo.Unity.Server.Managers.AlignmentBook.EnsureTable(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS CharacterAlignments`
- DDL — [Jondo.Unity.Server/Managers/AlignmentBook.cs:106](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AlignmentBook.cs#L106) — `Jondo.Unity.Server.Managers.AlignmentBook.EnsureTable(Microsoft.Data.Sqlite.SqliteConnection)` — `ALTER TABLE CharacterAlignments`
- MIGRATION — [Jondo.Unity.Server/Managers/AlignmentBook.cs:106](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AlignmentBook.cs#L106) — `Jondo.Unity.Server.Managers.AlignmentBook.EnsureTable(Microsoft.Data.Sqlite.SqliteConnection)` — `ADD COLUMN {column} INTEGER NOT NULL DEFAULT 0`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2EstateSeat.cs:150](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2EstateSeat.cs#L150) — `Jondo.Unity.Tests.Dofus2.EstateSeat.Forget(long)` (test source; not executed) — `DELETE FROM CharacterAlignments`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:65](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L65) (test source; not executed) — `CREATE TABLE CharacterAlignments`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:112](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L112) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.World(string, string, int)` (test source; not executed) — `INSERT INTO CharacterAlignments`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterAlignments");
SELECT COUNT(*) FROM "CharacterAlignments";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
