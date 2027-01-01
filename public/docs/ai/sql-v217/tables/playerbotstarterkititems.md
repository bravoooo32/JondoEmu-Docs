# PlayerbotStarterKitItems — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./playerbotstarterkititems.json) | [all static SQL references](../references/playerbotstarterkititems.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Bots/PlayerbotStarterKit.cs:41](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Bots/PlayerbotStarterKit.cs#L41) — `Jondo.Unity.Server.Bots.PlayerbotStarterKit.EnsureSchema()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| ItemUid | INTEGER | no | 1 | — |
| CharacterId | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Bots/PlayerbotStarterKit.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Bots/PlayerbotStarterKit.cs#L63) — `Jondo.Unity.Server.Bots.PlayerbotStarterKit.Read(long)` — `FROM PlayerbotStarterKitItems`
- WRITE — [Jondo.Unity.Server/Bots/PlayerbotStarterKit.cs:77](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Bots/PlayerbotStarterKit.cs#L77) — `Jondo.Unity.Server.Bots.PlayerbotStarterKit.RecordItem(long, long)` — `INSERT OR IGNORE INTO PlayerbotStarterKitItems`
- DDL — [Jondo.Unity.Server/Bots/PlayerbotStarterKit.cs:41](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Bots/PlayerbotStarterKit.cs#L41) — `Jondo.Unity.Server.Bots.PlayerbotStarterKit.EnsureSchema()` — `CREATE TABLE IF NOT EXISTS PlayerbotStarterKitItems`
- INDEX — [Jondo.Unity.Server/Bots/PlayerbotStarterKit.cs:45](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Bots/PlayerbotStarterKit.cs#L45) — `Jondo.Unity.Server.Bots.PlayerbotStarterKit.EnsureSchema()` — `CREATE INDEX IF NOT EXISTS IX_PlayerbotStarterKitItems_Character ON PlayerbotStarterKitItems(CharacterId)`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("PlayerbotStarterKitItems");
SELECT COUNT(*) FROM "PlayerbotStarterKitItems";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
