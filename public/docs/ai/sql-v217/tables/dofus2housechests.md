# Dofus2HouseChests — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2housechests.json) | [all static SQL references](../references/dofus2housechests.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs:157](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs#L157)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| HouseId | INTEGER | yes | — | — |
| Element | INTEGER | yes | — | — |
| Code | TEXT | yes | — | '' |
| Kamas | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Dofus2HouseChests_1 (HouseId, Element) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:89](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L89) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| HouseId | INTEGER | yes | — | — |
| Element | INTEGER | yes | — | — |
| Code | TEXT | yes | — | '' |
| Kamas | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Dofus2HouseChests_1 (HouseId, Element) UNIQUE

## Static SQL read/write/migration candidates (12)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2HouseStore.cs:98](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2HouseStore.cs#L98) — `Read()` — `FROM Dofus2HouseChests`
- READ — [Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs:270](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs#L270) — `Jondo.Unity.Server.Dofus2.Dofus2WorldMove.Joining.BringHouses()` — `FROM Dofus2HouseChests`
- READ — [Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs:333](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs#L333) — `Jondo.Unity.Server.Dofus2.Dofus2WorldMove.Joining.HolderOf(System.Collections.Generic.Dictionary<string, object?>)` — `JOIN Dofus2HouseChests`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2HouseStore.cs:102](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2HouseStore.cs#L102) — `Jondo.Unity.Server.Dofus2.Dofus2HouseStore.ChestOf(int, int)` — `INSERT OR IGNORE INTO Dofus2HouseChests`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2HouseStore.cs:107](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2HouseStore.cs#L107) — `Jondo.Unity.Server.Dofus2.Dofus2HouseStore.Save(Jondo.Unity.Server.Dofus2.HouseChest)` — `UPDATE Dofus2HouseChests`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs:268](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2WorldMove.cs#L268) — `Jondo.Unity.Server.Dofus2.Dofus2WorldMove.Joining.BringHouses()` — `INSERT INTO Dofus2HouseChests`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs:157](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2EstateData.cs#L157) — `CREATE TABLE IF NOT EXISTS Dofus2HouseChests`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2EstatesFlowTests.cs:121](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2EstatesFlowTests.cs#L121) — `Jondo.Unity.Tests.Dofus2.Dofus2EstatesFlowTests.A_house_is_bought_locked_shared_with_its_chests_and_sold_again()` (test source; not executed) — `DELETE FROM Dofus2HouseChests`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:89](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L89) (test source; not executed) — `CREATE TABLE Dofus2HouseChests`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:135](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L135) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.World(string, string, int)` (test source; not executed) — `INSERT INTO Dofus2HouseChests`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2HouseChests");
SELECT COUNT(*) FROM "Dofus2HouseChests";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
