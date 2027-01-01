# GuildOwnedRaids — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./guildownedraids.json) | [all static SQL references](../references/guildownedraids.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| GuildId | INTEGER | yes | 1 | — |
| RaidId | INTEGER | yes | 2 | — |
| BoughtUtcMs | INTEGER | yes | — | 0 |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_GuildOwnedRaids_1 (GuildId, RaidId) UNIQUE

## Static SQL read/write/migration candidates (0)
No recognized literal SQL occurrence.

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("GuildOwnedRaids");
SELECT COUNT(*) FROM "GuildOwnedRaids";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
