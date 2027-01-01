# Dofus2Guilds — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2guilds.json) | [all static SQL references](../references/dofus2guilds.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:127](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L127)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| ServerId | INTEGER | yes | — | — |
| Name | TEXT | yes | — | — |
| SymbolShape | INTEGER | yes | — | — |
| SymbolColor | INTEGER | yes | — | — |
| BackgroundShape | INTEGER | yes | — | — |
| BackgroundColor | INTEGER | yes | — | — |
| Experience | INTEGER | yes | — | 0 |
| BoostPoints | INTEGER | yes | — | 0 |
| Pods | INTEGER | yes | — | — |
| Prospecting | INTEGER | yes | — | — |
| Wisdom | INTEGER | yes | — | — |
| MaxCollectors | INTEGER | yes | — | — |
| Spells | TEXT | yes | — | '' |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Dofus2Guilds_1 (ServerId, Name) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:94](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L94) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| ServerId | INTEGER | yes | — | — |
| Name | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Dofus2Guilds_1 (ServerId, Name) UNIQUE

## Static SQL read/write/migration candidates (7)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:162](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L162) — `Jondo.Unity.Server.Dofus2.Dofus2GuildStore.Load()` — `FROM Dofus2Guilds`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:220](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L220) — `Jondo.Unity.Server.Dofus2.Dofus2GuildStore.Create(string, Jondo.Dofus2.Protocol.GuildEmblem, long)` — `INSERT INTO Dofus2Guilds`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:232](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L232) — `Jondo.Unity.Server.Dofus2.Dofus2GuildStore.Save(Jondo.Unity.Server.Dofus2.Dofus2Guild)` — `UPDATE Dofus2Guilds`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:263](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L263) — `Jondo.Unity.Server.Dofus2.Dofus2GuildStore.Dissolve(long)` — `DELETE FROM Dofus2Guilds`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:127](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L127) — `CREATE TABLE IF NOT EXISTS Dofus2Guilds`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:94](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L94) (test source; not executed) — `CREATE TABLE Dofus2Guilds`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:139](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L139) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.World(string, string, int)` (test source; not executed) — `INSERT INTO Dofus2Guilds`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Guilds");
SELECT COUNT(*) FROM "Dofus2Guilds";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
