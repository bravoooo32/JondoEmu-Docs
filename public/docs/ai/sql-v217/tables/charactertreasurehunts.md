# CharacterTreasureHunts — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./charactertreasurehunts.json) | [all static SQL references](../references/charactertreasurehunts.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/TreasureHunts.cs:592](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TreasureHunts.cs#L592) — `Jondo.Unity.Server.Managers.TreasureHunts.EnsureTable()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | yes | 1 | — |
| QuestType | INTEGER | yes | 2 | — |
| Legendary | INTEGER | yes | — | 0 |
| Checkpoint | INTEGER | yes | — | 0 |
| Retries | INTEGER | yes | — | — |
| StartMap | INTEGER | yes | — | — |
| Steps | TEXT | yes | — | — |
| Flags | TEXT | yes | — | '' |
| Unchanged | INTEGER | yes | — | 0 |
| StartedMs | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_CharacterTreasureHunts_1 (CharacterId, QuestType) UNIQUE

## Static SQL read/write/migration candidates (6)
- READ — [Jondo.Unity.Server/Managers/TreasureHunts.cs:498](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TreasureHunts.cs#L498) — `Jondo.Unity.Server.Managers.TreasureHunts.Read(long)` — `FROM CharacterTreasureHunts`
- WRITE — [Jondo.Unity.Server/Managers/TreasureHunts.cs:537](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TreasureHunts.cs#L537) — `Jondo.Unity.Server.Managers.TreasureHunts.Store(Jondo.Unity.Server.Managers.TreasureHunts.Hunt)` — `INSERT INTO CharacterTreasureHunts`
- WRITE — [Jondo.Unity.Server/Managers/TreasureHunts.cs:572](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TreasureHunts.cs#L572) — `Jondo.Unity.Server.Managers.TreasureHunts.Delete(long, int)` — `DELETE FROM CharacterTreasureHunts`
- DDL — [Jondo.Unity.Server/Managers/TreasureHunts.cs:592](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TreasureHunts.cs#L592) — `Jondo.Unity.Server.Managers.TreasureHunts.EnsureTable()` — `CREATE TABLE IF NOT EXISTS CharacterTreasureHunts`
- DDL — [Jondo.Unity.Server/Managers/TreasureHunts.cs:618](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TreasureHunts.cs#L618) — `Jondo.Unity.Server.Managers.TreasureHunts.EnsureTable()` — `ALTER TABLE CharacterTreasureHunts`
- MIGRATION — [Jondo.Unity.Server/Managers/TreasureHunts.cs:618](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TreasureHunts.cs#L618) — `Jondo.Unity.Server.Managers.TreasureHunts.EnsureTable()` — `ADD COLUMN {column} INTEGER NOT NULL DEFAULT {fallback}`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("CharacterTreasureHunts");
SELECT COUNT(*) FROM "CharacterTreasureHunts";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
