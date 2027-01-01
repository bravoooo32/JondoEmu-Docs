# Dofus2ChatChannels — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2chatchannels.json) | [all static SQL references](../references/dofus2chatchannels.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2ChatChannels.cs:46](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2ChatChannels.cs#L46) — `Jondo.Unity.Server.Dofus2.Dofus2ChatChannels.Connect()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Off | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2ChatChannels.cs:57](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2ChatChannels.cs#L57) — `Jondo.Unity.Server.Dofus2.Dofus2ChatChannels.Read(long)` — `FROM Dofus2ChatChannels`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2ChatChannels.cs:67](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2ChatChannels.cs#L67) — `Jondo.Unity.Server.Dofus2.Dofus2ChatChannels.Write(long, System.Collections.Generic.HashSet<uint>)` — `INSERT OR REPLACE INTO Dofus2ChatChannels`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2ChatChannels.cs:46](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2ChatChannels.cs#L46) — `Jondo.Unity.Server.Dofus2.Dofus2ChatChannels.Connect()` — `CREATE TABLE IF NOT EXISTS Dofus2ChatChannels`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2ChatChannels");
SELECT COUNT(*) FROM "Dofus2ChatChannels";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
