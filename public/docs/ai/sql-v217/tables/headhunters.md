# HeadHunters — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./headhunters.json) | [all static SQL references](../references/headhunters.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [ModSources/Headhunters.Server/HeadHunts.cs:584](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Headhunters.Server/HeadHunts.cs#L584)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| CharacterId | INTEGER | no | 1 | — |
| Chapeuvepes | INTEGER | yes | — | 0 |
| Kills | INTEGER | yes | — | 0 |
| Survivals | INTEGER | yes | — | 0 |
| Failures | INTEGER | yes | — | 0 |
| Streak | INTEGER | yes | — | 0 |
| LockedUntilMs | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (5)
- READ — [ModSources/Headhunters.Server/HeadHunts.cs:557](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Headhunters.Server/HeadHunts.cs#L557) — `FROM HeadHunters`
- WRITE — [ModSources/Headhunters.Server/HeadHunts.cs:177](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Headhunters.Server/HeadHunts.cs#L177) — `INSERT INTO HeadHunters`
- WRITE — [ModSources/Headhunters.Server/HeadHunts.cs:299](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Headhunters.Server/HeadHunts.cs#L299) — `DELETE FROM HeadHunters`
- DDL — [ModSources/Headhunters.Server/HeadHunts.cs:584](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Headhunters.Server/HeadHunts.cs#L584) — `CREATE TABLE IF NOT EXISTS HeadHunters`
- WRITE — [ModSources/Headhunters.Server/Tests/HeadHuntTests.cs:306](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Headhunters.Server/Tests/HeadHuntTests.cs#L306) (test source; not executed) — `UPDATE HeadHunters`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("HeadHunters");
SELECT COUNT(*) FROM "HeadHunters";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
