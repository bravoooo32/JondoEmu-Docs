# CharacterItemShortcuts — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characteritemshortcuts.json) | [all static SQL references](../references/characteritemshortcuts.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Database/ShortcutRows.cs:10](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/ShortcutRows.cs#L10)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| Slot | INTEGER | yes | 2 | — |
| Kind | TEXT | yes | — | — |
| ItemGid | INTEGER | no | — | — |
| ItemUid | INTEGER | no | — | — |
| PresetUuid | TEXT | no | — | — |
| SpellId | INTEGER | no | — | — |
| SmileyId | INTEGER | no | — | — |
| EmoteId | INTEGER | no | — | — |
| Enable | INTEGER | no | — | — |
| ObjectGid | INTEGER | no | — | — |
| OutfitUuid | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterItemShortcuts_1 (CharacterId, Slot) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/ShortcutRowsMigrationTests.cs:13](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShortcutRowsMigrationTests.cs#L13) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| Slot | INTEGER | yes | 2 | — |
| Shortcut | BLOB | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterItemShortcuts_1 (CharacterId, Slot) UNIQUE

## Static SQL read/write/migration candidates (13)
- READ — [Jondo.Unity.Server/Database/Migrations/ShortcutRowsMigration.cs:47](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/ShortcutRowsMigration.cs#L47) — `Jondo.Unity.Server.Database.Migrations.ShortcutRowsMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection)` — `FROM CharacterItemShortcuts`
- READ — [Jondo.Unity.Server/Database/ShortcutRows.cs:58](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/ShortcutRows.cs#L58) — `Jondo.Unity.Server.Database.ShortcutRows.Read(Microsoft.Data.Sqlite.SqliteConnection, long, Microsoft.Data.Sqlite.SqliteTransaction?)` — `FROM CharacterItemShortcuts`
- WRITE — [Jondo.Unity.Server/Database/ShortcutRows.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/ShortcutRows.cs#L42) — `Jondo.Unity.Server.Database.ShortcutRows.Put(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, long, Jondo.Unity.Protocol.Game.Shortcut)` — `INSERT OR REPLACE INTO CharacterItemShortcuts`
- WRITE — [Jondo.Unity.Server/Managers/ItemShortcuts.cs:75](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ItemShortcuts.cs#L75) — `Jondo.Unity.Server.Managers.ItemShortcuts.Delete(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, long, int?)` — `DELETE FROM CharacterItemShortcuts`
- DDL — [Jondo.Unity.Server/Database/Migrations/ShortcutRowsMigration.cs:26](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/ShortcutRowsMigration.cs#L26) — `Jondo.Unity.Server.Database.Migrations.ShortcutRowsMigration.Apply(Microsoft.Data.Sqlite.SqliteConnection)` — `ALTER TABLE CharacterItemShortcuts`
- DDL — [Jondo.Unity.Server/Database/ShortcutRows.cs:10](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/ShortcutRows.cs#L10) — `CREATE TABLE CharacterItemShortcuts`
- DDL — [Jondo.Unity.Server.Tests/ShortcutRowsMigrationTests.cs:13](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShortcutRowsMigrationTests.cs#L13) (test source; not executed) — `CREATE TABLE CharacterItemShortcuts`
- WRITE — [Jondo.Unity.Server.Tests/ShortcutRowsMigrationTests.cs:24](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShortcutRowsMigrationTests.cs#L24) — `Jondo.Unity.Server.Tests.ShortcutRowsMigrationTests.Both_profiles_upgrade_the_same_historical_bytes_to_the_same_ordered_bars()` (test source; not executed) — `INSERT INTO CharacterItemShortcuts`
- WRITE — [Jondo.Unity.Server.Tests/ShortcutRowsMigrationTests.cs:51](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShortcutRowsMigrationTests.cs#L51) — `Jondo.Unity.Server.Tests.ShortcutRowsMigrationTests.Bad_second_slot_preserves_original_bytes_and_ledger_for_retry(string)` (test source; not executed) — `INSERT INTO CharacterItemShortcuts`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterItemShortcuts");
SELECT COUNT(*) FROM "CharacterItemShortcuts";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
