# RaidBestTeam36 — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./raidbestteam36.json) | [all static SQL references](../references/raidbestteam36.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildRaidLadder.cs:47](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidLadder.cs#L47)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| GuildId | INTEGER | no | 1 | — |
| RaidId | INTEGER | no | 2 | — |
| Week | TEXT | no | 3 | — |
| Members | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_RaidBestTeam36_1 (GuildId, RaidId, Week) UNIQUE

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Managers/GuildRaidLadder.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidLadder.cs#L55) — `Jondo.Unity.Server.Managers.GuildRaidLadder.Eligible(long, int, string, long, long, long)` — `FROM RaidBestTeam36`
- WRITE — [Jondo.Unity.Server/Managers/GuildStore.cs:1228](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L1228) — `Jondo.Unity.Server.Managers.GuildStore.RecordRaidScore(long, int, long, System.DateTimeOffset, long, System.Collections.Generic.IReadOnlyList<long>)` — `INSERT OR REPLACE INTO RaidBestTeam36`
- DDL — [Jondo.Unity.Server/Managers/GuildRaidLadder.cs:47](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidLadder.cs#L47) — `CREATE TABLE IF NOT EXISTS RaidBestTeam36`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("RaidBestTeam36");
SELECT COUNT(*) FROM "RaidBestTeam36";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
