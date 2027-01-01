# Dofus2GuildCollectors — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2guildcollectors.json) | [all static SQL references](../references/dofus2guildcollectors.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:135](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L135)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| GuildId | INTEGER | yes | — | — |
| MapId | INTEGER | yes | — | — |
| CellId | INTEGER | yes | — | — |
| SubArea | INTEGER | yes | — | — |
| FirstName | INTEGER | yes | — | — |
| LastName | INTEGER | yes | — | — |
| HiredBy | INTEGER | yes | — | — |
| HirerName | TEXT | yes | — | — |
| HiredAt | TEXT | yes | — | — |
| SafeUntil | TEXT | yes | — | — |
| Kamas | INTEGER | yes | — | 0 |
| Experience | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (5)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:177](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L177) — `Jondo.Unity.Server.Dofus2.Dofus2GuildStore.Load()` — `FROM Dofus2GuildCollectors`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:323](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L323) — `Jondo.Unity.Server.Dofus2.Dofus2GuildStore.Hire(long, long, int, int, int, int, long, string, System.DateTime)` — `INSERT INTO Dofus2GuildCollectors`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:335](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L335) — `Jondo.Unity.Server.Dofus2.Dofus2GuildStore.Save(Jondo.Unity.Server.Dofus2.Dofus2Collector)` — `UPDATE Dofus2GuildCollectors`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:342](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L342) — `Jondo.Unity.Server.Dofus2.Dofus2GuildStore.Remove(Jondo.Unity.Server.Dofus2.Dofus2Collector)` — `DELETE FROM Dofus2GuildCollectors`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs:135](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2GuildStore.cs#L135) — `CREATE TABLE IF NOT EXISTS Dofus2GuildCollectors`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2GuildCollectors");
SELECT COUNT(*) FROM "Dofus2GuildCollectors";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
