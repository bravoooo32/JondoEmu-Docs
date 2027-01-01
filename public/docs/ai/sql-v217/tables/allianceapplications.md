# AllianceApplications — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./allianceapplications.json) | [all static SQL references](../references/allianceapplications.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/AllianceStore.cs:152](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L152) — `Jondo.Unity.Server.Managers.AllianceStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| AllianceId | INTEGER | yes | — | — |
| Message | TEXT | yes | — | '' |
| WhenMs | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (7)
- READ — [Jondo.Unity.Server/Managers/AllianceStore.cs:737](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L737) — `Jondo.Unity.Server.Managers.AllianceStore.ApplicationOf(long)` — `FROM AllianceApplications`
- READ — [Jondo.Unity.Server/Managers/AllianceStore.cs:751](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L751) — `Jondo.Unity.Server.Managers.AllianceStore.Applications(long)` — `FROM AllianceApplications`
- WRITE — [Jondo.Unity.Server/Managers/AllianceStore.cs:428](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L428) — `Jondo.Unity.Server.Managers.AllianceStore.Dissolve(Microsoft.Data.Sqlite.SqliteConnection, long)` — `DELETE FROM AllianceApplications`
- WRITE — [Jondo.Unity.Server/Managers/AllianceStore.cs:722](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L722) — `Jondo.Unity.Server.Managers.AllianceStore.Apply(long, long, string)` — `INSERT OR REPLACE INTO AllianceApplications`
- WRITE — [Jondo.Unity.Server/Managers/AllianceStore.cs:765](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L765) — `Jondo.Unity.Server.Managers.AllianceStore.DropApplication(long)` — `DELETE FROM AllianceApplications`
- DDL — [Jondo.Unity.Server/Managers/AllianceStore.cs:152](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L152) — `Jondo.Unity.Server.Managers.AllianceStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS AllianceApplications`
- INDEX — [Jondo.Unity.Server/Managers/AllianceStore.cs:158](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L158) — `Jondo.Unity.Server.Managers.AllianceStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE INDEX IF NOT EXISTS IdxAllianceApplicationsAlliance ON AllianceApplications (AllianceId)`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AllianceApplications");
SELECT COUNT(*) FROM "AllianceApplications";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
