# Dofus2Houses — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2houses.json) | [all static SQL references](../references/dofus2houses.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs:154](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs#L154)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| HouseId | INTEGER | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| CharacterId | INTEGER | yes | — | — |
| Owner | TEXT | yes | — | — |
| Price | INTEGER | yes | — | 0 |
| Code | TEXT | yes | — | '' |
| GuildId | INTEGER | yes | — | 0 |
| GuildRights | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:87](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L87) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| HouseId | INTEGER | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| CharacterId | INTEGER | yes | — | — |
| Owner | TEXT | yes | — | — |
| Price | INTEGER | yes | — | 0 |
| Code | TEXT | yes | — | '' |
| GuildId | INTEGER | yes | — | 0 |
| GuildRights | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (10)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2HouseStore.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2HouseStore.cs#L42) — `FROM Dofus2Houses`
- READ — [Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs:251](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs#L251) — `Jondo.Unity.Server.Dofus2.Dofus2WorldMove.Joining.BringHouses()` — `FROM Dofus2Houses`
- READ — [Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs:333](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs#L333) — `Jondo.Unity.Server.Dofus2.Dofus2WorldMove.Joining.HolderOf(System.Collections.Generic.Dictionary<string, object?>)` — `FROM Dofus2Houses`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2HouseStore.cs:83](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2HouseStore.cs#L83) — `Jondo.Unity.Server.Dofus2.Dofus2HouseStore.Save(Jondo.Unity.Server.Dofus2.HouseDeed)` — `INSERT OR REPLACE INTO Dofus2Houses`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2HouseStore.cs:91](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2HouseStore.cs#L91) — `Jondo.Unity.Server.Dofus2.Dofus2HouseStore.Remove(int)` — `DELETE FROM Dofus2Houses`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs:154](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs#L154) — `CREATE TABLE IF NOT EXISTS Dofus2Houses`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:87](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L87) (test source; not executed) — `CREATE TABLE Dofus2Houses`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:134](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L134) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.World(string, string, int)` (test source; not executed) — `INSERT INTO Dofus2Houses`
- READ — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:270](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L270) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.The_players_of_a_second_world_join_those_of_the_first()` (test source; not executed) — `FROM Dofus2Houses`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Houses");
SELECT COUNT(*) FROM "Dofus2Houses";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
