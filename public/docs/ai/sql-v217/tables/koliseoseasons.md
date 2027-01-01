# KoliseoSeasons — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./koliseoseasons.json) | [all static SQL references](../references/koliseoseasons.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | 1 | — |
| StartedAt | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/KoliseoLadder.cs:274](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoLadder.cs#L274) — `Jondo.Unity.Server.Managers.KoliseoLadder.Open()`

Columns and foreign-key metadata match the bundled schema above. Declaration indexes may differ; see JSON.
### Test fixture
- CREATE — [Jondo.Unity.Tests/Combat/KoliseoPeersTests.cs:24](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/KoliseoPeersTests.cs#L24) — `Jondo.Unity.Tests.Combat.KoliseoPeersTests.Remote_ids_are_scoped_and_expired_or_unplaced_rows_stay_out()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | — | no | — | — |
| StartedAt | — | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (10)
- READ — [Jondo.Unity.Server/Managers/KoliseoLadder.cs:354](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoLadder.cs#L354) — `Jondo.Unity.Server.Managers.KoliseoLadder.CurrentSeason(Microsoft.Data.Sqlite.SqliteConnection, System.DateTime)` — `FROM KoliseoSeasons`
- READ — [Jondo.Unity.Server/Managers/KoliseoLadder.cs:467](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoLadder.cs#L467) — `Jondo.Unity.Server.Managers.KoliseoLadder.LastSeasonNumber()` — `FROM KoliseoSeasons`
- READ — [Jondo.Unity.Server/Managers/KoliseoPeers.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoPeers.cs#L33) — `Jondo.Unity.Server.Managers.KoliseoPeers.Merge(System.Collections.Generic.List<Jondo.Unity.Server.Managers.Ladders.KoliseoLine>, System.Collections.Generic.IEnumerable<int>, System.Collections.Generic.IReadOnlyDictionary<int, string>, int, int, int, System.DateTimeOffset)` — `JOIN KoliseoSeasons`
- WRITE — [Jondo.Unity.Server/Managers/KoliseoLadder.cs:370](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoLadder.cs#L370) — `Jondo.Unity.Server.Managers.KoliseoLadder.CurrentSeason(Microsoft.Data.Sqlite.SqliteConnection, System.DateTime)` — `INSERT INTO KoliseoSeasons`
- WRITE — [Jondo.Unity.Server/Managers/KoliseoLadder.cs:479](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoLadder.cs#L479) — `Jondo.Unity.Server.Managers.KoliseoLadder.EraseSeasonsAfter(int)` — `DELETE FROM KoliseoSeasons`
- WRITE — [Jondo.Unity.Server/Managers/KoliseoLadder.cs:492](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoLadder.cs#L492) — `Jondo.Unity.Server.Managers.KoliseoLadder.StartSeason(System.DateTime)` — `INSERT INTO KoliseoSeasons`
- DDL — [Jondo.Unity.Server/Managers/KoliseoLadder.cs:274](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoLadder.cs#L274) — `Jondo.Unity.Server.Managers.KoliseoLadder.Open()` — `CREATE TABLE IF NOT EXISTS KoliseoSeasons`
- DDL — [Jondo.Unity.Tests/Combat/KoliseoPeersTests.cs:24](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/KoliseoPeersTests.cs#L24) — `Jondo.Unity.Tests.Combat.KoliseoPeersTests.Remote_ids_are_scoped_and_expired_or_unplaced_rows_stay_out()` (test source; not executed) — `CREATE TABLE KoliseoSeasons`
- WRITE — [Jondo.Unity.Tests/Combat/KoliseoPeersTests.cs:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/KoliseoPeersTests.cs#L27) — `Jondo.Unity.Tests.Combat.KoliseoPeersTests.Remote_ids_are_scoped_and_expired_or_unplaced_rows_stay_out()` (test source; not executed) — `INSERT INTO KoliseoSeasons`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("KoliseoSeasons");
SELECT COUNT(*) FROM "KoliseoSeasons";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
