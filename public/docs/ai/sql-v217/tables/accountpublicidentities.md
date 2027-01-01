# AccountPublicIdentities — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./accountpublicidentities.json) | [all static SQL references](../references/accountpublicidentities.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/AccountPublicIdentity.cs:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountPublicIdentity.cs#L27) — `Jondo.Unity.Server.Managers.AccountPublicIdentity.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | no | 1 | — |
| Nickname | TEXT | yes | — | — |
| NormalizedName | TEXT | yes | — | — |
| Tag | TEXT | yes | — | — |
| ChangedUtc | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_AccountPublicIdentities_1 (NormalizedName) UNIQUE

## Static SQL read/write/migration candidates (11)
- READ — [Jondo.Unity.Server/Managers/AccountPublicIdentity.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountPublicIdentity.cs#L39) — `Jondo.Unity.Server.Managers.AccountPublicIdentity.Read(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?, long)` — `FROM AccountPublicIdentities`
- READ — [Jondo.Unity.Server/Managers/AccountPublicIdentity.cs:52](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountPublicIdentity.cs#L52) — `Jondo.Unity.Server.Managers.AccountPublicIdentity.All()` — `FROM AccountPublicIdentities`
- READ — [Jondo.Unity.Server/Managers/AccountPublicIdentity.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountPublicIdentity.cs#L88) — `Jondo.Unity.Server.Managers.AccountPublicIdentity.Resolve(string)` — `FROM AccountPublicIdentities`
- WRITE — [Jondo.Unity.Server/Managers/AccountPublicIdentity.cs:64](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountPublicIdentity.cs#L64) — `Jondo.Unity.Server.Managers.AccountPublicIdentity.Apply(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction, long, string, string, long)` — `INSERT INTO AccountPublicIdentities`
- DDL — [Jondo.Unity.Server/Managers/AccountPublicIdentity.cs:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AccountPublicIdentity.cs#L27) — `Jondo.Unity.Server.Managers.AccountPublicIdentity.EnsureSchema(Microsoft.Data.Sqlite.SqliteConnection, Microsoft.Data.Sqlite.SqliteTransaction?)` — `CREATE TABLE IF NOT EXISTS AccountPublicIdentities`
- READ — [Jondo.Unity.Tests/Launcher/AccountServicesEndToEndTests.cs:77](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Launcher/AccountServicesEndToEndTests.cs#L77) — `Jondo.Unity.Tests.Launcher.AccountServicesEndToEndTests.Real_window_through_json_adapter_persists_both_services_and_replays_a_committed_restoration()` (test source; not executed) — `FROM AccountPublicIdentities`
- WRITE — [Jondo.Unity.Tests/Network/WebApiFlowTests.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Network/WebApiFlowTests.cs#L42) — `Jondo.Unity.Tests.Network.WebApiFlowTests.Dispose()` (test source; not executed) — `DELETE FROM AccountPublicIdentities`
- WRITE — [Jondo.Unity.Tests/Social/SocialDispatchTests.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Social/SocialDispatchTests.cs#L70) — `Jondo.Unity.Tests.Social.SocialDispatchTests.Whisper_checks_the_tag_before_delivery_and_rejects_self_offline_and_muted_senders()` (test source; not executed) — `INSERT INTO AccountPublicIdentities`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AccountPublicIdentities");
SELECT COUNT(*) FROM "AccountPublicIdentities";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
