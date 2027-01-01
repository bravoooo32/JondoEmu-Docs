# CharacterPresets — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./characterpresets.json) | [all static SQL references](../references/characterpresets.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/CharacterPresets.cs:243](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterPresets.cs#L243) — `Jondo.Unity.Server.Managers.CharacterPresets.EnsureTable()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| Uuid | TEXT | yes | 2 | — |
| Position | INTEGER | yes | — | — |
| Data | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterPresets_1 (CharacterId, Uuid) UNIQUE

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L33) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.ShopAccountServicesTests()` (test source; not executed)
- CREATE — [Jondo.Unity.Tests/Launcher/AccountServicesEndToEndTests.cs:200](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Launcher/AccountServicesEndToEndTests.cs#L200) — `Jondo.Unity.Tests.Launcher.AccountServicesEndToEndTests.PrivateFixture.PrivateFixture()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| Id | INTEGER | yes | 2 | — |
| Data | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterPresets_1 (CharacterId, Id) UNIQUE

## Static SQL read/write/migration candidates (12)
- READ — [Jondo.Unity.Server/Managers/CharacterPresets.cs:83](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterPresets.cs#L83) — `Jondo.Unity.Server.Managers.CharacterPresets.Of(long)` — `FROM CharacterPresets`
- WRITE — [Jondo.Unity.Server/Managers/CharacterPresets.cs:170](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterPresets.cs#L170) — `Jondo.Unity.Server.Managers.CharacterPresets.Delete(long, string)` — `DELETE FROM CharacterPresets`
- WRITE — [Jondo.Unity.Server/Managers/CharacterPresets.cs:202](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterPresets.cs#L202) — `Jondo.Unity.Server.Managers.CharacterPresets.Forget(long)` — `DELETE FROM CharacterPresets`
- WRITE — [Jondo.Unity.Server/Managers/CharacterPresets.cs:219](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterPresets.cs#L219) — `Jondo.Unity.Server.Managers.CharacterPresets.Write(long, Jondo.Unity.Server.Managers.CharacterPresets.Preset)` — `INSERT OR REPLACE INTO CharacterPresets`
- DDL — [Jondo.Unity.Server/Managers/CharacterPresets.cs:243](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterPresets.cs#L243) — `Jondo.Unity.Server.Managers.CharacterPresets.EnsureTable()` — `CREATE TABLE IF NOT EXISTS CharacterPresets`
- DDL — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L33) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.ShopAccountServicesTests()` (test source; not executed) — `CREATE TABLE CharacterPresets`
- WRITE — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:96](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L96) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.CreateArchive(int, int)` (test source; not executed) — `INSERT INTO CharacterPresets`
- READ — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:240](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L240) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.Restore_uses_the_original_id_and_preserves_progress_inventory_effects_and_binary_values()` (test source; not executed) — `FROM CharacterPresets`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterPresets");
SELECT COUNT(*) FROM "CharacterPresets";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
