# AccountCharacterSlots — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./accountcharacterslots.json) | [all static SQL references](../references/accountcharacterslots.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/CharacterSlotEntitlements.cs:26](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterSlotEntitlements.cs#L26) — `Jondo.Unity.Server.Managers.CharacterSlotEntitlements.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | no | 1 | — |
| ExtraSlots | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Managers/CharacterSlotEntitlements.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterSlotEntitlements.cs#L39) — `Jondo.Unity.Server.Managers.CharacterSlotEntitlements.LimitFor(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, long, int)` — `FROM AccountCharacterSlots`
- WRITE — [Jondo.Unity.Server/Managers/CharacterSlotEntitlements.cs:64](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterSlotEntitlements.cs#L64) — `Jondo.Unity.Server.Managers.CharacterSlotEntitlements.Grant(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, int, int)` — `INSERT INTO AccountCharacterSlots`
- DDL — [Jondo.Unity.Server/Managers/CharacterSlotEntitlements.cs:26](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterSlotEntitlements.cs#L26) — `Jondo.Unity.Server.Managers.CharacterSlotEntitlements.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS AccountCharacterSlots`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AccountCharacterSlots");
SELECT COUNT(*) FROM "AccountCharacterSlots";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
