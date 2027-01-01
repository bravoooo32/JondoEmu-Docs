# CharacterEmotes — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./characteremotes.json) | [all static SQL references](../references/characteremotes.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| EmoteId | INTEGER | yes | 2 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterEmotes_1 (CharacterId, EmoteId) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2Roster.cs:29](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Roster.cs#L29)
- CREATE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5721](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5721) — `Jondo.Unity.Server.DatabaseManager.EnsureProgressionTables()`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:67](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L67) (test source; not executed)

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (18)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Roster.cs:143](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Roster.cs#L143) — `Jondo.Unity.Server.Dofus2.Dofus2Roster.EmotesOf(long)` — `FROM CharacterEmotes`
- READ — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5814](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5814) — `Jondo.Unity.Server.DatabaseManager.LoadEmotes(long)` — `FROM CharacterEmotes`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Roster.cs:152](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Roster.cs#L152) — `Jondo.Unity.Server.Dofus2.Dofus2Roster.Learn(long, int)` — `INSERT OR IGNORE INTO CharacterEmotes`
- WRITE — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5836](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5836) — `Jondo.Unity.Server.DatabaseManager.SaveEmote(long, int)` — `INSERT INTO CharacterEmotes`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2Roster.cs:29](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Roster.cs#L29) — `CREATE TABLE IF NOT EXISTS CharacterEmotes`
- DDL — [Jondo.Unity.Server/Managers/DatabaseManager.cs:5721](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5721) — `Jondo.Unity.Server.DatabaseManager.EnsureProgressionTables()` — `CREATE TABLE IF NOT EXISTS CharacterEmotes`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:67](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L67) (test source; not executed) — `CREATE TABLE CharacterEmotes`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:113](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L113) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.World(string, string, int)` (test source; not executed) — `INSERT INTO CharacterEmotes`
- READ — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:192](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L192) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.The_first_world_comes_as_it_is_and_only_once()` (test source; not executed) — `FROM CharacterEmotes`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterEmotes");
SELECT COUNT(*) FROM "CharacterEmotes";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
