# RetiredCharacterIds — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **test-only**. [JSON](./retiredcharacterids.json) | [all static SQL references](../references/retiredcharacterids.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Test fixture
- CREATE — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:36](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L36) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.ShopAccountServicesTests()` (test source; not executed)
- CREATE — [Jondo.Unity.Tests/Launcher/AccountServicesEndToEndTests.cs:203](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Launcher/AccountServicesEndToEndTests.cs#L203) — `Jondo.Unity.Tests.Launcher.AccountServicesEndToEndTests.PrivateFixture.PrivateFixture()` (test source; not executed)
- CREATE — [ModSources/Heroes.Server/Tests/HeroesAiTestWorld.cs:118](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Heroes.Server/Tests/HeroesAiTestWorld.cs#L118) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (8)
- DDL — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:36](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L36) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.ShopAccountServicesTests()` (test source; not executed) — `CREATE TABLE RetiredCharacterIds`
- WRITE — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:112](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L112) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.ArchiveExisting()` (test source; not executed) — `INSERT OR IGNORE INTO RetiredCharacterIds`
- READ — [Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs:243](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ShopAccountServicesTests.cs#L243) — `Jondo.Unity.Server.Tests.ShopAccountServicesTests.Restore_uses_the_original_id_and_preserves_progress_inventory_effects_and_binary_values()` (test source; not executed) — `FROM RetiredCharacterIds`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("RetiredCharacterIds");
SELECT COUNT(*) FROM "RetiredCharacterIds";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
