# WakfuContacts — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./wakfucontacts.json) | [all static SQL references](../references/wakfucontacts.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Wakfu.Server/Social/SqliteContacts.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Social/SqliteContacts.cs#L31) — `Jondo.Wakfu.Server.Social.SqliteContacts.SqliteContacts(string)`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Account | INTEGER | yes | 1 | — |
| Contact | INTEGER | yes | 2 | — |
| Name | TEXT | yes | — | — |
| Ignored | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WakfuContacts_1 (Account, Contact) UNIQUE

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Wakfu.Server/Social/SqliteContacts.cs:39](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Social/SqliteContacts.cs#L39) — `Jondo.Wakfu.Server.Social.SqliteContacts.Of(long)` — `FROM WakfuContacts`
- WRITE — [Jondo.Wakfu.Server/Social/SqliteContacts.cs:49](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Social/SqliteContacts.cs#L49) — `Jondo.Wakfu.Server.Social.SqliteContacts.Keep(long, Jondo.Wakfu.Server.Social.KeptContact)` — `INSERT OR REPLACE INTO WakfuContacts`
- WRITE — [Jondo.Wakfu.Server/Social/SqliteContacts.cs:56](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Social/SqliteContacts.cs#L56) — `Jondo.Wakfu.Server.Social.SqliteContacts.Drop(long, long)` — `DELETE FROM WakfuContacts`
- DDL — [Jondo.Wakfu.Server/Social/SqliteContacts.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Wakfu.Server/Social/SqliteContacts.cs#L31) — `Jondo.Wakfu.Server.Social.SqliteContacts.SqliteContacts(string)` — `CREATE TABLE IF NOT EXISTS WakfuContacts`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WakfuContacts");
SELECT COUNT(*) FROM "WakfuContacts";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
