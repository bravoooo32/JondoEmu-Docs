# Dofus2GuildMembers — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2guildmembers.json) | [all static SQL references](../references/dofus2guildmembers.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:132](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L132)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| GuildId | INTEGER | yes | — | — |
| Rank | INTEGER | yes | — | — |
| Rights | INTEGER | yes | — | — |
| GivenExperience | INTEGER | yes | — | — |
| ExperiencePercent | INTEGER | yes | — | — |
| Warned | INTEGER | yes | — | — |
| LastSeen | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:95](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L95) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| GuildId | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (10)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:170](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L170) — `Jondo.Unity.Server.Dofus2.Dofus2GuildStore.Load()` — `FROM Dofus2GuildMembers`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:263](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L263) — `Jondo.Unity.Server.Dofus2.Dofus2GuildStore.Dissolve(long)` — `DELETE FROM Dofus2GuildMembers`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:281](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L281) — `Jondo.Unity.Server.Dofus2.Dofus2GuildStore.Join(long, long, int, uint, int)` — `INSERT INTO Dofus2GuildMembers`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:287](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L287) — `Jondo.Unity.Server.Dofus2.Dofus2GuildStore.Save(Jondo.Unity.Server.Dofus2.Dofus2GuildMember)` — `UPDATE Dofus2GuildMembers`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:132](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L132) — `CREATE TABLE IF NOT EXISTS Dofus2GuildMembers`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:95](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L95) (test source; not executed) — `CREATE TABLE Dofus2GuildMembers`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:140](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L140) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.World(string, string, int)` (test source; not executed) — `INSERT INTO Dofus2GuildMembers`
- READ — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:197](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L197) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.The_first_world_comes_as_it_is_and_only_once()` (test source; not executed) — `FROM Dofus2GuildMembers`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2GuildMembers");
SELECT COUNT(*) FROM "Dofus2GuildMembers";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
