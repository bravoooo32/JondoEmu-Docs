# CharacterColors — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **test-only**. [JSON](./charactercolors.json) | [all static SQL references](../references/charactercolors.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L34) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.ShopAccountServicesTests()` (test source; not executed)
- CREATE — [Jondo.Unity.Tests/Launcher/AccountServicesEndToEndTests.cs:201](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Launcher/AccountServicesEndToEndTests.cs#L201) — `Jondo.Unity.Tests.Launcher.AccountServicesEndToEndTests.PrivateFixture.PrivateFixture()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Payload | BLOB | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (6)
- DDL — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L34) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.ShopAccountServicesTests()` (test source; not executed) — `CREATE TABLE CharacterColors`
- WRITE — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:97](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L97) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.CreateArchive(int, int)` (test source; not executed) — `INSERT INTO CharacterColors`
- READ — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:241](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L241) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.Restore_uses_the_original_id_and_preserves_progress_inventory_effects_and_binary_values()` (test source; not executed) — `FROM CharacterColors`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterColors");
SELECT COUNT(*) FROM "CharacterColors";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
