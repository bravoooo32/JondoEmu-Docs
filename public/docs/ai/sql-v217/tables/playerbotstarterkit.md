# PlayerbotStarterKit — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./playerbotstarterkit.json) | [all static SQL references](../references/playerbotstarterkit.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Bots/PlayerbotStarterKit.cs:37](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Bots/PlayerbotStarterKit.cs#L37) — `Jondo.Unity.Server.Bots.PlayerbotStarterKit.EnsureSchema()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| GrantedAtUtc | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Bots/PlayerbotStarterKit.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Bots/PlayerbotStarterKit.cs#L59) — `Jondo.Unity.Server.Bots.PlayerbotStarterKit.Read(long)` — `FROM PlayerbotStarterKit`
- WRITE — [Jondo.Unity.Server/Bots/PlayerbotStarterKit.cs:89](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Bots/PlayerbotStarterKit.cs#L89) — `Jondo.Unity.Server.Bots.PlayerbotStarterKit.Finish(long)` — `INSERT OR IGNORE INTO PlayerbotStarterKit`
- DDL — [Jondo.Unity.Server/Bots/PlayerbotStarterKit.cs:37](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Bots/PlayerbotStarterKit.cs#L37) — `Jondo.Unity.Server.Bots.PlayerbotStarterKit.EnsureSchema()` — `CREATE TABLE IF NOT EXISTS PlayerbotStarterKit`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("PlayerbotStarterKit");
SELECT COUNT(*) FROM "PlayerbotStarterKit";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
