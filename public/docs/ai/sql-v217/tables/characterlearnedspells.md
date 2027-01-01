# CharacterLearnedSpells — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characterlearnedspells.json) | [all static SQL references](../references/characterlearnedspells.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/LearnedSpells.cs:217](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/LearnedSpells.cs#L217) — `Jondo.Unity.Server.Managers.LearnedSpells.EnsureTable()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| SpellId | INTEGER | yes | 2 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterLearnedSpells_1 (CharacterId, SpellId) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/LearnedSpells.cs:196](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/LearnedSpells.cs#L196) — `Jondo.Unity.Server.Managers.LearnedSpells.Read(long)` — `FROM CharacterLearnedSpells`
- WRITE — [Jondo.Unity.Server/Managers/LearnedSpells.cs:157](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/LearnedSpells.cs#L157) — `Jondo.Unity.Server.Managers.LearnedSpells.Learn(long, int)` — `INSERT OR IGNORE INTO CharacterLearnedSpells`
- DDL — [Jondo.Unity.Server/Managers/LearnedSpells.cs:217](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/LearnedSpells.cs#L217) — `Jondo.Unity.Server.Managers.LearnedSpells.EnsureTable()` — `CREATE TABLE IF NOT EXISTS CharacterLearnedSpells`
- WRITE — [Jondo.Unity.Tests/World/SpellScrollTests.cs:113](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SpellScrollTests.cs#L113) — `Jondo.Unity.Tests.World.SpellScrollTests.ForgetSpells()` (test source; not executed) — `DELETE FROM CharacterLearnedSpells`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterLearnedSpells");
SELECT COUNT(*) FROM "CharacterLearnedSpells";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
