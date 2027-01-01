# Kept — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **test-only**. [JSON](./kept.json) | [all static SQL references](../references/kept.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Test fixture
- CREATE — [Jondo.Unity.Tests/Quests/TemporisHostTests.cs:81](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/TemporisHostTests.cs#L81) — `Jondo.Unity.Tests.Quests.TemporisHostTests.A_new_edition_starts_with_empty_databases_of_its_own_and_keeps_the_ones_it_has()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Id | INTEGER | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (1)
- DDL — [Jondo.Unity.Tests/Quests/TemporisHostTests.cs:81](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/TemporisHostTests.cs#L81) — `Jondo.Unity.Tests.Quests.TemporisHostTests.A_new_edition_starts_with_empty_databases_of_its_own_and_keeps_the_ones_it_has()` (test source; not executed) — `CREATE TABLE Kept`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Kept");
SELECT COUNT(*) FROM "Kept";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
