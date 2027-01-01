# GuildRaidParticipants — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./guildraidparticipants.json) | [all static SQL references](../references/guildraidparticipants.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildRaidBoard.cs:634](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidBoard.cs#L634) — `Jondo.Unity.Server.Managers.GuildRaidStore.Open()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Uuid | TEXT | yes | 1 | — |
| CharacterId | INTEGER | yes | 2 | — |
| GroupId | INTEGER | yes | — | — |
| IsCaptain | INTEGER | yes | — | 0 |
| Ord | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_GuildRaidParticipants_1 (Uuid, CharacterId) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Managers/GuildRaidBoard.cs:694](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidBoard.cs#L694) — `Jondo.Unity.Server.Managers.GuildRaidStore.LoadAll()` — `FROM GuildRaidParticipants`
- WRITE — [Jondo.Unity.Server/Managers/GuildRaidBoard.cs:752](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidBoard.cs#L752) — `Jondo.Unity.Server.Managers.GuildRaidStore.Save(Jondo.Unity.Server.Managers.GuildRaidBoard.Raid)` — `DELETE FROM GuildRaidParticipants`
- WRITE — [Jondo.Unity.Server/Managers/GuildRaidBoard.cs:761](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidBoard.cs#L761) — `Jondo.Unity.Server.Managers.GuildRaidStore.Save(Jondo.Unity.Server.Managers.GuildRaidBoard.Raid)` — `INSERT INTO GuildRaidParticipants`
- DDL — [Jondo.Unity.Server/Managers/GuildRaidBoard.cs:634](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildRaidBoard.cs#L634) — `Jondo.Unity.Server.Managers.GuildRaidStore.Open()` — `CREATE TABLE IF NOT EXISTS GuildRaidParticipants`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("GuildRaidParticipants");
SELECT COUNT(*) FROM "GuildRaidParticipants";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
