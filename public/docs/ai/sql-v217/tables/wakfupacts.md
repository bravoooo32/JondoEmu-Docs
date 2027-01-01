# WakfuPacts — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfupacts.json) | [all static SQL references](../references/wakfupacts.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Pacts/PactStore.cs:53](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Pacts/PactStore.cs#L53) — `Jondo.Wakfu.Server.Pacts.SqlitePacts.SqlitePacts(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Account | INTEGER | no | 1 | — |
| Pact | INTEGER | yes | — | — |
| Since | INTEGER | yes | — | — |
| Items | TEXT | yes | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (3)
- READ — [Jondo.Wakfu.Server/Pacts/PactStore.cs:62](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Pacts/PactStore.cs#L62) — `Jondo.Wakfu.Server.Pacts.SqlitePacts.Of(long)` — `FROM WakfuPacts`
- WRITE — [Jondo.Wakfu.Server/Pacts/PactStore.cs:77](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Pacts/PactStore.cs#L77) — `Jondo.Wakfu.Server.Pacts.SqlitePacts.Save(Jondo.Wakfu.Server.Pacts.PactLedger)` — `INSERT OR REPLACE INTO WakfuPacts`
- DDL — [Jondo.Wakfu.Server/Pacts/PactStore.cs:53](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Pacts/PactStore.cs#L53) — `Jondo.Wakfu.Server.Pacts.SqlitePacts.SqlitePacts(string)` — `CREATE TABLE IF NOT EXISTS WakfuPacts`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuPacts");
SELECT COUNT(*) FROM "WakfuPacts";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
