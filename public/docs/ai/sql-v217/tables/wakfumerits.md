# WakfuMerits — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfumerits.json) | [all static SQL references](../references/wakfumerits.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Pacts/PactStore.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Pacts/PactStore.cs#L55) — `Jondo.Wakfu.Server.Pacts.SqlitePacts.SqlitePacts(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Character | INTEGER | no | 1 | — |
| Record | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Wakfu.Server/Pacts/PactStore.cs:89](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Pacts/PactStore.cs#L89) — `Jondo.Wakfu.Server.Pacts.SqlitePacts.Ladder()` — `FROM WakfuMerits`
- WRITE — [Jondo.Wakfu.Server/Pacts/PactStore.cs:97](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Pacts/PactStore.cs#L97) — `Jondo.Wakfu.Server.Pacts.SqlitePacts.Save(Jondo.Wakfu.Server.Pacts.MeritRecord)` — `INSERT OR REPLACE INTO WakfuMerits`
- WRITE — [Jondo.Wakfu.Server/Quests/Neutrality.cs:57](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Quests/Neutrality.cs#L57) — `Jondo.Wakfu.Server.Quests.SqliteQuests.Renounce(Jondo.Wakfu.Server.Characters.WakfuCharacter, long, long)` — `UPDATE WakfuMerits`
- DDL — [Jondo.Wakfu.Server/Pacts/PactStore.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Pacts/PactStore.cs#L55) — `Jondo.Wakfu.Server.Pacts.SqlitePacts.SqlitePacts(string)` — `CREATE TABLE IF NOT EXISTS WakfuMerits`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuMerits");
SELECT COUNT(*) FROM "WakfuMerits";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
