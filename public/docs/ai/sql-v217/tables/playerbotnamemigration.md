# PlayerbotNameMigration — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./playerbotnamemigration.json) | [all static SQL references](../references/playerbotnamemigration.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Bots/PlayerbotNameMigration.cs:48](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Bots/PlayerbotNameMigration.cs#L48) — `Jondo.Unity.Server.Bots.PlayerbotNameMigration.Rename(int, long, long, string, string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| OriginalName | TEXT | yes | — | — |
| DisplayName | TEXT | yes | — | — |
| MigratedAtUtc | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (2)
- WRITE — [Jondo.Unity.Server/Bots/PlayerbotNameMigration.cs:57](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Bots/PlayerbotNameMigration.cs#L57) — `Jondo.Unity.Server.Bots.PlayerbotNameMigration.Rename(int, long, long, string, string)` — `INSERT INTO PlayerbotNameMigration`
- DDL — [Jondo.Unity.Server/Bots/PlayerbotNameMigration.cs:48](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Bots/PlayerbotNameMigration.cs#L48) — `Jondo.Unity.Server.Bots.PlayerbotNameMigration.Rename(int, long, long, string, string)` — `CREATE TABLE IF NOT EXISTS PlayerbotNameMigration`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("PlayerbotNameMigration");
SELECT COUNT(*) FROM "PlayerbotNameMigration";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
