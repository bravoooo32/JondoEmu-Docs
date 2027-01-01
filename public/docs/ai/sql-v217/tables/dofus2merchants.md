# Dofus2Merchants — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2merchants.json) | [all static SQL references](../references/dofus2merchants.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs:226](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs#L226)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| MapId | INTEGER | yes | — | — |
| Cell | INTEGER | yes | — | — |
| Direction | INTEGER | yes | — | — |
| Name | TEXT | yes | — | — |
| Breed | INTEGER | yes | — | — |
| Sex | INTEGER | yes | — | — |
| Colors | TEXT | yes | — | — |
| Skins | TEXT | yes | — | — |
| Kamas | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:85](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L85) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| MapId | INTEGER | yes | — | — |
| Name | TEXT | yes | — | — |
| Kamas | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (13)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Merchants.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Merchants.cs#L63) — `FROM Dofus2Merchants`
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Merchants.cs:172](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Merchants.cs#L172) — `Jondo.Unity.Server.Dofus2.Dofus2Merchants.ComeBackAsync(Jondo.Unity.Server.Dofus2.Dofus2Player)` — `FROM Dofus2Merchants`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Merchants.cs:173](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Merchants.cs#L173) — `Jondo.Unity.Server.Dofus2.Dofus2Merchants.ComeBackAsync(Jondo.Unity.Server.Dofus2.Dofus2Player)` — `DELETE FROM Dofus2Merchants`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Merchants.cs:191](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Merchants.cs#L191) — `Jondo.Unity.Server.Dofus2.Dofus2Merchants.SendAwayAsync(long, int)` — `UPDATE Dofus2Merchants`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Merchants.cs:343](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Merchants.cs#L343) — `Jondo.Unity.Server.Dofus2.Dofus2Merchants.StartAsync(Jondo.Unity.Server.Dofus2.Dofus2Player)` — `INSERT OR REPLACE INTO Dofus2Merchants`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs:226](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Commerce.cs#L226) — `CREATE TABLE IF NOT EXISTS Dofus2Merchants`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs:169](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs#L169) — `Jondo.Unity.Tests.Dofus2.Dofus2CommerceTests.Dispose()` (test source; not executed) — `DELETE FROM Dofus2Merchants`
- DDL — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:85](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L85) (test source; not executed) — `CREATE TABLE Dofus2Merchants`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:132](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L132) — `Jondo.Unity.Tests.Dofus2.Dofus2WorldMoveTests.World(string, string, int)` (test source; not executed) — `INSERT INTO Dofus2Merchants`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Merchants");
SELECT COUNT(*) FROM "Dofus2Merchants";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
