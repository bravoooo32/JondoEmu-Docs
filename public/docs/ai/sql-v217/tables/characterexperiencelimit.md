# CharacterExperienceLimit — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characterexperiencelimit.json) | [all static SQL references](../references/characterexperiencelimit.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/ExperienceLimit.cs:108](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ExperienceLimit.cs#L108) — `Jondo.Unity.Server.Managers.ExperienceLimit.EnsureTable()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Percent | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Managers/ExperienceLimit.cs:89](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ExperienceLimit.cs#L89) — `Jondo.Unity.Server.Managers.ExperienceLimit.Read(long)` — `FROM CharacterExperienceLimit`
- WRITE — [Jondo.Unity.Server/Managers/ExperienceLimit.cs:56](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ExperienceLimit.cs#L56) — `Jondo.Unity.Server.Managers.ExperienceLimit.Set(long, int)` — `INSERT INTO CharacterExperienceLimit`
- DDL — [Jondo.Unity.Server/Managers/ExperienceLimit.cs:108](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ExperienceLimit.cs#L108) — `Jondo.Unity.Server.Managers.ExperienceLimit.EnsureTable()` — `CREATE TABLE IF NOT EXISTS CharacterExperienceLimit`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterExperienceLimit");
SELECT COUNT(*) FROM "CharacterExperienceLimit";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
