# Dofus2CharacterChanges — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2characterchanges.json) | [all static SQL references](../references/dofus2characterchanges.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2CharacterChanges.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2CharacterChanges.cs#L59) — `Jondo.Unity.Server.Dofus2.Dofus2CharacterChanges.Connect()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Changes | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2CharacterChanges.cs:22](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2CharacterChanges.cs#L22) — `Jondo.Unity.Server.Dofus2.Dofus2CharacterChanges.Of(long)` — `FROM Dofus2CharacterChanges`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2CharacterChanges.cs:46](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2CharacterChanges.cs#L46) — `Jondo.Unity.Server.Dofus2.Dofus2CharacterChanges.Write(long, Jondo.Unity.Server.Dofus2.Dofus2CharacterChanges.Change)` — `DELETE FROM Dofus2CharacterChanges`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2CharacterChanges.cs:47](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2CharacterChanges.cs#L47) — `Jondo.Unity.Server.Dofus2.Dofus2CharacterChanges.Write(long, Jondo.Unity.Server.Dofus2.Dofus2CharacterChanges.Change)` — `INSERT INTO Dofus2CharacterChanges`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2CharacterChanges.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2CharacterChanges.cs#L59) — `Jondo.Unity.Server.Dofus2.Dofus2CharacterChanges.Connect()` — `CREATE TABLE IF NOT EXISTS Dofus2CharacterChanges`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2CharacterChanges");
SELECT COUNT(*) FROM "Dofus2CharacterChanges";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
