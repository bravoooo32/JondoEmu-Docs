# Guilds — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./guilds.json) | [all static SQL references](../references/guilds.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| Name | TEXT | yes | — | — |
| Level | INTEGER | yes | — | 1 |
| Experience | INTEGER | yes | — | 0 |
| EmblemSymbol | INTEGER | yes | — | 0 |
| EmblemSymbolColor | INTEGER | yes | — | 0 |
| EmblemBackground | INTEGER | yes | — | 0 |
| EmblemSymbolRgb | INTEGER | yes | — | 0 |
| FoundedUtc | TEXT | yes | — | '' |
| GuildKamas | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/GuildStore.cs:143](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L143) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
## Static SQL read/write/migration candidates (18)
- READ — [Jondo.Unity.Server/Managers/GuildStore.cs:425](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L425) — `Jondo.Unity.Server.Managers.GuildStore.GuildOf(long)` — `JOIN Guilds`
- READ — [Jondo.Unity.Server/Managers/GuildStore.cs:448](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L448) — `Jondo.Unity.Server.Managers.GuildStore.ById(long)` — `FROM Guilds`
- READ — [Jondo.Unity.Server/Managers/GuildStore.cs:470](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L470) — `Jondo.Unity.Server.Managers.GuildStore.ByName(string)` — `FROM Guilds`
- WRITE — [Jondo.Unity.Server/Managers/GuildStore.cs:356](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L356) — `Jondo.Unity.Server.Managers.GuildStore.Create(long, string, int, int, int, int)` — `INSERT INTO Guilds`
- WRITE — [Jondo.Unity.Server/Managers/GuildStore.cs:394](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L394) — `Jondo.Unity.Server.Managers.GuildStore.Rename(long, string)` — `UPDATE Guilds`
- WRITE — [Jondo.Unity.Server/Managers/GuildStore.cs:406](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L406) — `Jondo.Unity.Server.Managers.GuildStore.SetEmblem(long, int, int, int, int)` — `UPDATE Guilds`
- DDL — [Jondo.Unity.Server/Managers/GuildStore.cs:143](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GuildStore.cs#L143) — `Jondo.Unity.Server.Managers.GuildStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS Guilds`
- WRITE — [Jondo.Unity.Tests/World/GuildChestTests.cs:102](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildChestTests.cs#L102) — `Jondo.Unity.Tests.World.GuildChestTests.MakeGuild()` (test source; not executed) — `INSERT INTO Guilds`
- WRITE — [Jondo.Unity.Tests/World/GuildChestTests.cs:192](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/GuildChestTests.cs#L192) — `Jondo.Unity.Tests.World.GuildChestTests.An_item_goes_to_another_tab_and_joins_its_like()` (test source; not executed) — `UPDATE Guilds`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Guilds");
SELECT COUNT(*) FROM "Guilds";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
