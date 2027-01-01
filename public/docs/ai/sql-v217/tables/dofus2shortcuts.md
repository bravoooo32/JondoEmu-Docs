# Dofus2Shortcuts — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2shortcuts.json) | [all static SQL references](../references/dofus2shortcuts.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2ShortcutBars.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2ShortcutBars.cs#L32) — `Jondo.Unity.Server.Dofus2.Dofus2ShortcutBars.Open()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| Bar | INTEGER | yes | 2 | — |
| Slot | INTEGER | yes | 3 | — |
| Kind | INTEGER | yes | — | — |
| Value | INTEGER | yes | — | — |
| Gid | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Dofus2Shortcuts_1 (CharacterId, Bar, Slot) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:80](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L80) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| Bar | INTEGER | yes | 2 | — |
| Slot | INTEGER | yes | 3 | — |
| Kind | INTEGER | yes | — | — |
| Value | INTEGER | yes | — | — |
| Gid | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Dofus2Shortcuts_1 (CharacterId, Bar, Slot) UNIQUE

## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2ShortcutBars.cs:41](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2ShortcutBars.cs#L41) — `Jondo.Unity.Server.Dofus2.Dofus2ShortcutBars.Of(Jondo.Unity.Server.Dofus2.Dofus2Player)` — `FROM Dofus2Shortcuts`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2ShortcutBars.cs:58](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2ShortcutBars.cs#L58) — `Jondo.Unity.Server.Dofus2.Dofus2ShortcutBars.Put(Jondo.Unity.Server.Dofus2.Dofus2Player, int, int, Jondo.Unity.Server.Dofus2.Dofus2ShortcutBars.Entry?)` — `DELETE FROM Dofus2Shortcuts`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2ShortcutBars.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2ShortcutBars.cs#L59) — `Jondo.Unity.Server.Dofus2.Dofus2ShortcutBars.Put(Jondo.Unity.Server.Dofus2.Dofus2Player, int, int, Jondo.Unity.Server.Dofus2.Dofus2ShortcutBars.Entry?)` — `INSERT OR REPLACE INTO Dofus2Shortcuts`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2ShortcutBars.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2ShortcutBars.cs#L32) — `Jondo.Unity.Server.Dofus2.Dofus2ShortcutBars.Open()` — `CREATE TABLE IF NOT EXISTS Dofus2Shortcuts`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2EstateSeat.cs:148](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2EstateSeat.cs#L148) — `Jondo.Unity.Tests.Dofus2.EstateSeat.Forget(long)` (test source; not executed) — `DELETE FROM Dofus2Shortcuts`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:80](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L80) (test source; not executed) — `CREATE TABLE Dofus2Shortcuts`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:128](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L128) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.World(string, string, int)` (test source; not executed) — `INSERT INTO Dofus2Shortcuts`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Shortcuts");
SELECT COUNT(*) FROM "Dofus2Shortcuts";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
