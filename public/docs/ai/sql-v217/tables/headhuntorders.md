# HeadHuntOrders — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./headhuntorders.json) | [all static SQL references](../references/headhuntorders.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [ModSources/Headhunters.Server/HeadHunts.cs:592](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Headhunters.Server/HeadHunts.cs#L592)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Hunter | INTEGER | no | 1 | — |
| Target | INTEGER | yes | — | — |
| TakenMs | INTEGER | yes | — | — |
| OpenUntilMs | INTEGER | yes | — | 0 |
| RestUntilMs | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (6)
- READ — [ModSources/Headhunters.Server/HeadHunts.cs:563](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Headhunters.Server/HeadHunts.cs#L563) — `FROM HeadHuntOrders`
- WRITE — [ModSources/Headhunters.Server/HeadHunts.cs:188](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Headhunters.Server/HeadHunts.cs#L188) — `INSERT INTO HeadHuntOrders`
- WRITE — [ModSources/Headhunters.Server/HeadHunts.cs:198](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Headhunters.Server/HeadHunts.cs#L198) — `DELETE FROM HeadHuntOrders`
- DDL — [ModSources/Headhunters.Server/HeadHunts.cs:592](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Headhunters.Server/HeadHunts.cs#L592) — `CREATE TABLE IF NOT EXISTS HeadHuntOrders`
- WRITE — [ModSources/Headhunters.Server/Tests/HeadHuntTests.cs:307](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Headhunters.Server/Tests/HeadHuntTests.cs#L307) (test source; not executed) — `INSERT INTO HeadHuntOrders`
- READ — [ModSources/Headhunters.Server/Tests/HeadHuntTests.cs:347](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Headhunters.Server/Tests/HeadHuntTests.cs#L347) (test source; not executed) — `FROM HeadHuntOrders`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("HeadHuntOrders");
SELECT COUNT(*) FROM "HeadHuntOrders";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
