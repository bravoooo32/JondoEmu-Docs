# Dofus2Dopeuls — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2dopeuls.json) | [all static SQL references](../references/dofus2dopeuls.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2Dopeuls.cs:115](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Dopeuls.cs#L115) — `Jondo.Unity.Server.Dofus2.Dofus2Dopeuls.Connect()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| Monster | INTEGER | yes | 2 | — |
| Fought | INTEGER | yes | — | — |
| Won | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Dofus2Dopeuls_1 (CharacterId, Monster) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Dopeuls.cs:128](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Dopeuls.cs#L128) — `Jondo.Unity.Server.Dofus2.Dofus2Dopeuls.Load(long)` — `FROM Dofus2Dopeuls`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Dopeuls.cs:145](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Dopeuls.cs#L145) — `Jondo.Unity.Server.Dofus2.Dofus2Dopeuls.Store(Jondo.Unity.Server.Dofus2.Dofus2Player, int, Jondo.Unity.Server.Dofus2.Dofus2Dopeuls.Bout)` — `INSERT INTO Dofus2Dopeuls`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2Dopeuls.cs:115](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Dopeuls.cs#L115) — `Jondo.Unity.Server.Dofus2.Dofus2Dopeuls.Connect()` — `CREATE TABLE IF NOT EXISTS Dofus2Dopeuls`
- WRITE — [Jondo.Unity.Tests/Dofus2/Dofus2PlacesTests.cs:336](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Dofus2/Dofus2PlacesTests.cs#L336) — `Jondo.Unity.Tests.Dofus2.Dofus2PlacesTests.A_dopeul_is_fought_once_a_day_and_pays_in_doploons()` (test source; not executed) — `UPDATE Dofus2Dopeuls`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Dopeuls");
SELECT COUNT(*) FROM "Dofus2Dopeuls";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
