# Dofus2Arena — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2arena.json) | [all static SQL references](../references/dofus2arena.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2Arena.cs:388](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Arena.cs#L388) — `Jondo.Unity.Server.Dofus2.Dofus2Arena.Connect()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Rating | INTEGER | yes | — | — |
| Best | INTEGER | yes | — | — |
| BestToday | INTEGER | yes | — | — |
| Day | TEXT | yes | — | — |
| FightsToday | INTEGER | yes | — | — |
| WinsToday | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2Arena.cs:403](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Arena.cs#L403) — `Jondo.Unity.Server.Dofus2.Dofus2Arena.Load(Jondo.Unity.Server.Dofus2.Dofus2Player)` — `FROM Dofus2Arena`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2Arena.cs:431](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Arena.cs#L431) — `Jondo.Unity.Server.Dofus2.Dofus2Arena.Save(Jondo.Unity.Server.Dofus2.Dofus2Player, Jondo.Unity.Server.Dofus2.Dofus2Arena.Rating)` — `INSERT OR REPLACE INTO Dofus2Arena`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2Arena.cs:388](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2Arena.cs#L388) — `Jondo.Unity.Server.Dofus2.Dofus2Arena.Connect()` — `CREATE TABLE IF NOT EXISTS Dofus2Arena`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2Arena");
SELECT COUNT(*) FROM "Dofus2Arena";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
