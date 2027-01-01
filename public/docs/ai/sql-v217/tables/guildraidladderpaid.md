# GuildRaidLadderPaid — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./guildraidladderpaid.json) | [all static SQL references](../references/guildraidladderpaid.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildRaidLadder.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidLadder.cs#L71) — `Jondo.Unity.Server.Managers.GuildRaidLadder.Open()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Who | INTEGER | yes | 1 | — |
| IsGuild | INTEGER | yes | 2 | — |
| Week | TEXT | yes | 3 | — |
| RaidId | INTEGER | yes | 4 | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_GuildRaidLadderPaid_1 (Who, IsGuild, Week, RaidId) UNIQUE

## Static SQL read/write/migration candidates (2)
- WRITE — [Jondo.Unity.Server/Managers/GuildRaidLadder.cs:90](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidLadder.cs#L90) — `Jondo.Unity.Server.Managers.GuildRaidLadder.MarkPaid(long, bool, string, int, Jondo.Unity.Server.Managers.GuildRaidCatalogue.LadderReward)` — `INSERT OR IGNORE INTO GuildRaidLadderPaid`
- DDL — [Jondo.Unity.Server/Managers/GuildRaidLadder.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidLadder.cs#L71) — `Jondo.Unity.Server.Managers.GuildRaidLadder.Open()` — `CREATE TABLE IF NOT EXISTS GuildRaidLadderPaid`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("GuildRaidLadderPaid");
SELECT COUNT(*) FROM "GuildRaidLadderPaid";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
