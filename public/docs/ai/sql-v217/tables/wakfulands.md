# WakfuLands — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfulands.json) | [all static SQL references](../references/wakfulands.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Nations/SqliteLands.cs:79](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteLands.cs#L79) — `Jondo.Wakfu.Server.Nations.SqliteLands.SqliteLands(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Protector | INTEGER | no | 1 | — |
| Kamas | INTEGER | yes | — | — |
| ForChallenges | INTEGER | yes | — | — |
| ForClimate | INTEGER | yes | — | — |
| ForSpecies | INTEGER | yes | — | — |
| Tax | REAL | yes | — | — |
| Granted | INTEGER | no | — | — |
| Challenges | TEXT | yes | — | — |
| Monsters | TEXT | yes | — | — |
| Resources | TEXT | yes | — | — |
| Climate | INTEGER | no | — | — |
| ClimateSince | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

### Test fixture
- CREATE — [Jondo.Wakfu.Tests/WeatherTests.cs:197](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Tests/WeatherTests.cs#L197) (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Protector | INTEGER | no | 1 | — |
| Kamas | INTEGER | yes | — | — |
| ForChallenges | INTEGER | yes | — | — |
| ForClimate | INTEGER | yes | — | — |
| ForSpecies | INTEGER | yes | — | — |
| Tax | REAL | yes | — | — |
| Granted | INTEGER | no | — | — |
| Challenges | TEXT | yes | — | — |
| Monsters | TEXT | yes | — | — |
| Resources | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (8)
- READ — [Jondo.Wakfu.Server/Nations/SqliteLands.cs:159](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteLands.cs#L159) — `Jondo.Wakfu.Server.Nations.SqliteLands.Find(int)` — `FROM WakfuLands`
- WRITE — [Jondo.Wakfu.Server/Nations/SqliteLands.cs:187](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteLands.cs#L187) — `Jondo.Wakfu.Server.Nations.SqliteLands.Save(params System.Collections.Generic.IReadOnlyCollection<Jondo.Wakfu.Server.Nations.Land>)` — `INSERT OR REPLACE INTO WakfuLands`
- DDL — [Jondo.Wakfu.Server/Nations/SqliteLands.cs:79](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteLands.cs#L79) — `Jondo.Wakfu.Server.Nations.SqliteLands.SqliteLands(string)` — `CREATE TABLE IF NOT EXISTS WakfuLands`
- DDL — [Jondo.Wakfu.Server/Nations/SqliteLands.cs:86](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteLands.cs#L86) — `Jondo.Wakfu.Server.Nations.SqliteLands.SqliteLands(string)` — `ALTER TABLE WakfuLands`
- MIGRATION — [Jondo.Wakfu.Server/Nations/SqliteLands.cs:86](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteLands.cs#L86) — `Jondo.Wakfu.Server.Nations.SqliteLands.SqliteLands(string)` — `ADD Climate INTEGER`
- MIGRATION — [Jondo.Wakfu.Server/Nations/SqliteLands.cs:86](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Nations/SqliteLands.cs#L86) — `Jondo.Wakfu.Server.Nations.SqliteLands.SqliteLands(string)` — `ADD ClimateSince INTEGER`
- DDL — [Jondo.Wakfu.Tests/WeatherTests.cs:197](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Tests/WeatherTests.cs#L197) (test source; not executed) — `CREATE TABLE WakfuLands`
- WRITE — [Jondo.Wakfu.Tests/WeatherTests.cs:199](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Tests/WeatherTests.cs#L199) (test source; not executed) — `INSERT INTO WakfuLands`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuLands");
SELECT COUNT(*) FROM "WakfuLands";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
