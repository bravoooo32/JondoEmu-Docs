# GuildRaidClaims — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./guildraidclaims.json) | [all static SQL references](../references/guildraidclaims.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildRaidRewards.cs:49](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidRewards.cs#L49) — `Jondo.Unity.Server.Managers.GuildRaidRewards.Open()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| Week | TEXT | yes | 2 | — |
| RaidId | INTEGER | yes | — | — |
| RewardId | INTEGER | yes | 3 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_GuildRaidClaims_1 (CharacterId, Week, RewardId) UNIQUE

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Managers/GuildRaidRewards.cs:107](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidRewards.cs#L107) — `Jondo.Unity.Server.Managers.GuildRaidRewards.Claimed(long, System.DateTimeOffset)` — `FROM GuildRaidClaims`
- WRITE — [Jondo.Unity.Server/Managers/GuildRaidRewards.cs:160](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidRewards.cs#L160) — `Jondo.Unity.Server.Managers.GuildRaidRewards.ClaimAsync(System.Net.Sockets.NetworkStream, long, int, System.DateTimeOffset)` — `INSERT OR IGNORE INTO GuildRaidClaims`
- DDL — [Jondo.Unity.Server/Managers/GuildRaidRewards.cs:49](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidRewards.cs#L49) — `Jondo.Unity.Server.Managers.GuildRaidRewards.Open()` — `CREATE TABLE IF NOT EXISTS GuildRaidClaims`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("GuildRaidClaims");
SELECT COUNT(*) FROM "GuildRaidClaims";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
