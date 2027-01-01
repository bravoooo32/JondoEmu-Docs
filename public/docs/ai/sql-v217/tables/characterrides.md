# CharacterRides — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characterrides.json) | [all static SQL references](../references/characterrides.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Stable.cs:336](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Stable.cs#L336) — `Jondo.Unity.Server.Managers.Stable.Open()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Uid | INTEGER | yes | 1 | — |
| CharacterId | INTEGER | yes | — | — |
| Place | INTEGER | yes | — | — |
| Gid | INTEGER | yes | — | — |
| Effects | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Unity.Server/Managers/Stable.cs:83](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Stable.cs#L83) — `Jondo.Unity.Server.Managers.Stable.Of(long)` — `FROM CharacterRides`
- READ — [Jondo.Unity.Server/Managers/Stable.cs:165](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Stable.cs#L165) — `Jondo.Unity.Server.Managers.Stable.SetRideGauges(long, int, int)` — `FROM CharacterRides`
- WRITE — [Jondo.Unity.Server/Managers/Stable.cs:117](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Stable.cs#L117) — `Jondo.Unity.Server.Managers.Stable.Save(Jondo.Unity.Server.Managers.Stable.StoredRide)` — `INSERT INTO CharacterRides`
- WRITE — [Jondo.Unity.Server/Managers/Stable.cs:141](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Stable.cs#L141) — `Jondo.Unity.Server.Managers.Stable.Remove(long, long)` — `DELETE FROM CharacterRides`
- WRITE — [Jondo.Unity.Server/Managers/Stable.cs:178](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Stable.cs#L178) — `Jondo.Unity.Server.Managers.Stable.SetRideGauges(long, int, int)` — `UPDATE CharacterRides`
- DDL — [Jondo.Unity.Server/Managers/Stable.cs:336](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Stable.cs#L336) — `Jondo.Unity.Server.Managers.Stable.Open()` — `CREATE TABLE IF NOT EXISTS CharacterRides`
- INDEX — [Jondo.Unity.Server/Managers/Stable.cs:342](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Stable.cs#L342) — `Jondo.Unity.Server.Managers.Stable.Open()` — `CREATE INDEX IF NOT EXISTS CharacterRidesByCharacter ON CharacterRides (CharacterId)`
- WRITE — [Jondo.Unity.Tests/World/BreedingWindowFlowTests.cs:245](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/BreedingWindowFlowTests.cs#L245) — `Jondo.Unity.Tests.World.BreedingWindowFlowTests.Cleanup(long)` (test source; not executed) — `DELETE FROM CharacterRides`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterRides");
SELECT COUNT(*) FROM "CharacterRides";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
