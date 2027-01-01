# DeletedCharacterArchives — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./deletedcharacterarchives.json) | [all static SQL references](../references/deletedcharacterarchives.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/CharacterArchives.cs:30](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterArchives.cs#L30) — `Jondo.Unity.Server.Managers.CharacterArchives.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| ServerId | INTEGER | yes | — | — |
| Generation | TEXT | yes | — | — |
| Name | TEXT | yes | — | — |
| Level | INTEGER | yes | — | — |
| Breed | INTEGER | yes | — | — |
| Sex | INTEGER | yes | — | — |
| DeletedUtc | INTEGER | yes | — | — |
| Hash | TEXT | yes | — | — |
| Payload | TEXT | yes | — | — |
| MaximumItemUid | INTEGER | yes | — | 0 |
| RestoredUtc | INTEGER | no | — | — |
| RestorationReceiptId | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (19)
- READ — [Jondo.Unity.Server/Managers/CharacterArchives.cs:94](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterArchives.cs#L94) — `Jondo.Unity.Server.Managers.CharacterArchives.ListMetadata(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, long)` — `FROM DeletedCharacterArchives`
- READ — [Jondo.Unity.Server/Managers/CharacterArchives.cs:111](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterArchives.cs#L111) — `Jondo.Unity.Server.Managers.CharacterArchives.Read(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, long, long)` — `FROM DeletedCharacterArchives`
- READ — [Jondo.Unity.Server/Managers/CharacterArchives.cs:200](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterArchives.cs#L200) — `Jondo.Unity.Server.Managers.CharacterArchives.MaximumReservedUid(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?)` — `FROM DeletedCharacterArchives`
- WRITE — [Jondo.Unity.Server/Managers/CharacterArchives.cs:66](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterArchives.cs#L66) — `Jondo.Unity.Server.Managers.CharacterArchives.Capture(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, long, System.Collections.Generic.IEnumerable<string>, System.DateTimeOffset)` — `INSERT INTO DeletedCharacterArchives`
- WRITE — [Jondo.Unity.Server/Managers/CharacterArchives.cs:185](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterArchives.cs#L185) — `Jondo.Unity.Server.Managers.CharacterArchives.Restore(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, Jondo.Unity.Server.Managers.CharacterArchives.Archive, Jondo.Unity.Server.Managers.CharacterArchives.Snapshot, string, string, System.DateTimeOffset)` — `UPDATE DeletedCharacterArchives`
- WRITE — [Jondo.Unity.Server/Managers/CharacterArchives.cs:242](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterArchives.cs#L242) — `Jondo.Unity.Server.Managers.CharacterArchives.MigrateServer(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, int, int)` — `UPDATE DeletedCharacterArchives`
- DDL — [Jondo.Unity.Server/Managers/CharacterArchives.cs:30](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterArchives.cs#L30) — `Jondo.Unity.Server.Managers.CharacterArchives.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?)` — `CREATE TABLE IF NOT EXISTS DeletedCharacterArchives`
- INDEX — [Jondo.Unity.Server/Managers/CharacterArchives.cs:35](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterArchives.cs#L35) — `Jondo.Unity.Server.Managers.CharacterArchives.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?)` — `CREATE INDEX IF NOT EXISTS IX_DeletedCharacterArchives_Account ON DeletedCharacterArchives(AccountId,RestoredUtc)`
- WRITE — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:154](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L154) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Unknown_server_scoped_data_and_corrupt_archives_abort_without_partial_migration()` (test source; not executed) — `UPDATE DeletedCharacterArchives`
- READ — [Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs:156](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ServerIdMigrationTests.cs#L156) — `Jondo.Unity.Server.Tests.ServerIdMigrationTests.Unknown_server_scoped_data_and_corrupt_archives_abort_without_partial_migration()` (test source; not executed) — `FROM DeletedCharacterArchives`
- WRITE — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:299](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L299) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.Corrupt_archive_and_insert_failure_roll_back_without_charging()` (test source; not executed) — `UPDATE DeletedCharacterArchives`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("DeletedCharacterArchives");
SELECT COUNT(*) FROM "DeletedCharacterArchives";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
