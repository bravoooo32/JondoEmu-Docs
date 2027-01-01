# Dofus2Progress — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2progress.json) | [all static SQL references](../references/dofus2progress.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2Progress.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Progress.cs#L42)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Experience | INTEGER | yes | — | 0 |
| Kamas | INTEGER | yes | — | 0 |
| StatsPoints | INTEGER | yes | — | 0 |
| SpellsPoints | INTEGER | yes | — | 0 |
| Vitality | INTEGER | yes | — | 0 |
| Wisdom | INTEGER | yes | — | 0 |
| Strength | INTEGER | yes | — | 0 |
| Intelligence | INTEGER | yes | — | 0 |
| Chance | INTEGER | yes | — | 0 |
| Agility | INTEGER | yes | — | 0 |
| Spells | TEXT | yes | — | '' |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs:72](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2WorldMoveTests.cs#L72) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Kamas | INTEGER | yes | — | 0 |
| Spells | TEXT | yes | — | '' |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (10)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Progress.cs:64](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Progress.cs#L64) — `Jondo.Unity.Server.Dofus2.Dofus2Progress.Of(Jondo.Unity.Server.DbCharacter)` — `FROM Dofus2Progress`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Progress.cs:108](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Progress.cs#L108) — `Jondo.Unity.Server.Dofus2.Dofus2Progress.Save()` — `INSERT INTO Dofus2Progress`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Progress.cs:137](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Progress.cs#L137) — `Jondo.Unity.Server.Dofus2.Dofus2Progress.Delete(long)` — `DELETE FROM Dofus2Progress`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2Progress.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Progress.cs#L42) — `CREATE TABLE IF NOT EXISTS Dofus2Progress`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs:170](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs#L170) — `Jondo.Unity.Tests.Dofus2.Dofus2CommerceTests.Dispose()` (test source; not executed) — `DELETE FROM Dofus2Progress`
- READ — [Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs:603](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2CommerceTests.cs#L603) — `Jondo.Unity.Tests.Dofus2.Dofus2CommerceTests.Goods(Jondo.Unity.Tests.Dofus2.Dofus2CommerceTests.Client)` (test source; not executed) — `FROM Dofus2Progress`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2EstateSeat.cs:160](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2EstateSeat.cs#L160) — `Jondo.Unity.Tests.Dofus2.EstateSeat.Dispose()` (test source; not executed) — `DELETE FROM Dofus2Progress`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Progress");
SELECT COUNT(*) FROM "Dofus2Progress";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
