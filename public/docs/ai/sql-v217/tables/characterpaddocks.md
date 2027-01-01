# CharacterPaddocks — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characterpaddocks.json) | [all static SQL references](../references/characterpaddocks.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Stable.cs:343](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Stable.cs#L343) — `Jondo.Unity.Server.Managers.Stable.Open()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| Paddock | INTEGER | yes | 2 | — |
| Gauges | TEXT | yes | — | — |
| Active | TEXT | yes | — | — |
| TickedMs | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterPaddocks_1 (CharacterId, Paddock) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/Stable.cs:203](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Stable.cs#L203) — `Jondo.Unity.Server.Managers.Stable.GaugesOf(long, int)` — `FROM CharacterPaddocks`
- WRITE — [Jondo.Unity.Server/Managers/Stable.cs:229](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Stable.cs#L229) — `Jondo.Unity.Server.Managers.Stable.SaveGauges(long, int, Jondo.Unity.Server.Managers.Stable.Gauges)` — `INSERT INTO CharacterPaddocks`
- DDL — [Jondo.Unity.Server/Managers/Stable.cs:343](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Stable.cs#L343) — `Jondo.Unity.Server.Managers.Stable.Open()` — `CREATE TABLE IF NOT EXISTS CharacterPaddocks`
- WRITE — [Jondo.Unity.Tests/World/BreedingWindowFlowTests.cs:245](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/BreedingWindowFlowTests.cs#L245) — `Jondo.Unity.Tests.World.BreedingWindowFlowTests.Cleanup(long)` (test source; not executed) — `DELETE FROM CharacterPaddocks`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterPaddocks");
SELECT COUNT(*) FROM "CharacterPaddocks";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
