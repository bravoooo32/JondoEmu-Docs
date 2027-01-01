# CharacterEpicDeaths — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characterepicdeaths.json) | [all static SQL references](../references/characterepicdeaths.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/EpicMode.cs:309](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EpicMode.cs#L309) — `Jondo.Unity.Server.Managers.EpicMode.Open()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Deaths | INTEGER | yes | — | — |
| MaxLevel | INTEGER | yes | — | — |
| Dead | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/EpicMode.cs:266](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EpicMode.cs#L266) — `Jondo.Unity.Server.Managers.EpicMode.Of(long)` — `FROM CharacterEpicDeaths`
- WRITE — [Jondo.Unity.Server/Managers/EpicMode.cs:252](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EpicMode.cs#L252) — `Jondo.Unity.Server.Managers.EpicMode.PlayedWithoutTheMode(long)` — `UPDATE CharacterEpicDeaths`
- WRITE — [Jondo.Unity.Server/Managers/EpicMode.cs:278](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EpicMode.cs#L278) — `Jondo.Unity.Server.Managers.EpicMode.Write(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, Jondo.Unity.Server.Managers.EpicMode.Record)` — `INSERT INTO CharacterEpicDeaths`
- DDL — [Jondo.Unity.Server/Managers/EpicMode.cs:309](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EpicMode.cs#L309) — `Jondo.Unity.Server.Managers.EpicMode.Open()` — `CREATE TABLE IF NOT EXISTS CharacterEpicDeaths`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterEpicDeaths");
SELECT COUNT(*) FROM "CharacterEpicDeaths";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
