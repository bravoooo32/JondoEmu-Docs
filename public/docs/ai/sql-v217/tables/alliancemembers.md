# AllianceMembers — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./alliancemembers.json) | [all static SQL references](../references/alliancemembers.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/AllianceStore.cs:116](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L116) — `Jondo.Unity.Server.Managers.AllianceStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| AllianceId | INTEGER | yes | — | — |
| Rank | INTEGER | yes | — | 4 |
| JoinedUtcMs | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (9)
- READ — [Jondo.Unity.Server/Managers/AllianceStore.cs:255](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L255) — `Jondo.Unity.Server.Managers.AllianceStore.AllianceOf(long)` — `JOIN AllianceMembers`
- READ — [Jondo.Unity.Server/Managers/AllianceStore.cs:285](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L285) — `Jondo.Unity.Server.Managers.AllianceStore.Members(long)` — `FROM AllianceMembers`
- READ — [Jondo.Unity.Server/Managers/AllianceStore.cs:305](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L305) — `Jondo.Unity.Server.Managers.AllianceStore.MemberOf(long)` — `FROM AllianceMembers`
- WRITE — [Jondo.Unity.Server/Managers/AllianceStore.cs:352](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L352) — `Jondo.Unity.Server.Managers.AllianceStore.AddMember(Microsoft.Data.Sqlite.SqliteConnection, long, long, int, long)` — `INSERT OR REPLACE INTO AllianceMembers`
- WRITE — [Jondo.Unity.Server/Managers/AllianceStore.cs:365](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L365) — `Jondo.Unity.Server.Managers.AllianceStore.SetRank(long, int)` — `UPDATE AllianceMembers`
- WRITE — [Jondo.Unity.Server/Managers/AllianceStore.cs:387](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L387) — `Jondo.Unity.Server.Managers.AllianceStore.Leave(long)` — `DELETE FROM AllianceMembers`
- DDL — [Jondo.Unity.Server/Managers/AllianceStore.cs:116](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L116) — `Jondo.Unity.Server.Managers.AllianceStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS AllianceMembers`
- INDEX — [Jondo.Unity.Server/Managers/AllianceStore.cs:122](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AllianceStore.cs#L122) — `Jondo.Unity.Server.Managers.AllianceStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE INDEX IF NOT EXISTS IdxAllianceMembersAlliance ON AllianceMembers (AllianceId)`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AllianceMembers");
SELECT COUNT(*) FROM "AllianceMembers";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
