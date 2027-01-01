# CharacterAlterations — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characteralterations.json) | [all static SQL references](../references/characteralterations.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/Alterations.cs:373](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Alterations.cs#L373) — `Jondo.Unity.Server.Managers.Alterations.EnsureTable()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| AlterationId | INTEGER | yes | 2 | — |
| FromMs | INTEGER | yes | — | — |
| Kind | INTEGER | yes | — | — |
| LeftCount | INTEGER | yes | — | 0 |
| Total | INTEGER | yes | — | 0 |
| UntilMs | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterAlterations_1 (CharacterId, AlterationId) UNIQUE

## Static SQL read/write/migration candidates (5)
- READ — [Jondo.Unity.Server/Managers/Alterations.cs:296](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Alterations.cs#L296) — `Jondo.Unity.Server.Managers.Alterations.Read(long)` — `FROM CharacterAlterations`
- WRITE — [Jondo.Unity.Server/Managers/Alterations.cs:327](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Alterations.cs#L327) — `Jondo.Unity.Server.Managers.Alterations.Store(long, Jondo.Unity.Server.Managers.Alterations.Active)` — `INSERT INTO CharacterAlterations`
- WRITE — [Jondo.Unity.Server/Managers/Alterations.cs:353](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Alterations.cs#L353) — `Jondo.Unity.Server.Managers.Alterations.Delete(long, int)` — `DELETE FROM CharacterAlterations`
- DDL — [Jondo.Unity.Server/Managers/Alterations.cs:373](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Alterations.cs#L373) — `Jondo.Unity.Server.Managers.Alterations.EnsureTable()` — `CREATE TABLE IF NOT EXISTS CharacterAlterations`
- WRITE — [Jondo.Unity.Tests/World/AlterationTests.cs:390](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/AlterationTests.cs#L390) — `Jondo.Unity.Tests.World.AlterationTests.ForgetAlterations()` (test source; not executed) — `DELETE FROM CharacterAlterations`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterAlterations");
SELECT COUNT(*) FROM "CharacterAlterations";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
