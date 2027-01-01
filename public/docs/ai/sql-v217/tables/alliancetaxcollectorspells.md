# AllianceTaxCollectorSpells — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./alliancetaxcollectorspells.json) | [all static SQL references](../references/alliancetaxcollectorspells.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/TaxCollectorStore.cs:90](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TaxCollectorStore.cs#L90) — `Jondo.Unity.Server.Managers.TaxCollectorStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AllianceId | INTEGER | yes | 1 | — |
| Slot | INTEGER | yes | 2 | — |
| SpellLevelId | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_AllianceTaxCollectorSpells_1 (AllianceId, Slot) UNIQUE

## Static SQL read/write/migration candidates (1)
- DDL — [Jondo.Unity.Server/Managers/TaxCollectorStore.cs:90](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TaxCollectorStore.cs#L90) — `Jondo.Unity.Server.Managers.TaxCollectorStore.EnsureTables(Microsoft.Data.Sqlite.SqliteConnection)` — `CREATE TABLE IF NOT EXISTS AllianceTaxCollectorSpells`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("AllianceTaxCollectorSpells");
SELECT COUNT(*) FROM "AllianceTaxCollectorSpells";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
