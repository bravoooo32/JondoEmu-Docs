# AllianceProfiles — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./allianceprofiles.json) | [all static SQL references](../references/allianceprofiles.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/AllianceStore.cs:133](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L133) — `Jondo.Unity.Server.Managers.AllianceStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AllianceId | INTEGER | no | 1 | — |
| WhenMs | INTEGER | yes | — | 0 |
| Description | TEXT | yes | — | '' |
| Title | TEXT | yes | — | '' |
| MinLevel | INTEGER | yes | — | 50 |
| Recruitment | INTEGER | yes | — | 1 |
| Tags | TEXT | yes | — | '' |
| Languages | TEXT | yes | — | '' |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/AllianceStore.cs:510](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L510) — `Jondo.Unity.Server.Managers.AllianceStore.ProfileOf(long)` — `FROM AllianceProfiles`
- WRITE — [Jondo.Unity.Server/Managers/AllianceStore.cs:426](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L426) — `Jondo.Unity.Server.Managers.AllianceStore.Dissolve(Microsoft.Data.Sqlite.SqliteConnection, long)` — `DELETE FROM AllianceProfiles`
- WRITE — [Jondo.Unity.Server/Managers/AllianceStore.cs:537](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L537) — `Jondo.Unity.Server.Managers.AllianceStore.SaveProfile(Microsoft.Data.Sqlite.SqliteConnection, Jondo.Unity.Server.Managers.AllianceStore.Profile)` — `INSERT OR REPLACE INTO AllianceProfiles`
- DDL — [Jondo.Unity.Server/Managers/AllianceStore.cs:133](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L133) — `Jondo.Unity.Server.Managers.AllianceStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS AllianceProfiles`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AllianceProfiles");
SELECT COUNT(*) FROM "AllianceProfiles";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
