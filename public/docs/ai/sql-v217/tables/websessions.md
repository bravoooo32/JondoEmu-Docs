# WebSessions — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./websessions.json) | [all static SQL references](../references/websessions.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Managers/WebSessionStore.cs:107](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/WebSessionStore.cs#L107) — `Jondo.Unity.Server.Managers.WebSessionStore.Connect()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| TokenHash | TEXT | no | 1 | — |
| AccountId | INTEGER | yes | — | — |
| CreatedAt | INTEGER | yes | — | — |
| LastSeen | INTEGER | yes | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_WebSessions_1 (TokenHash) UNIQUE

## Static SQL read/write/migration candidates (12)
- READ — [Jondo.Unity.Server/Managers/WebSessionStore.cs:44](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/WebSessionStore.cs#L44) — `Jondo.Unity.Server.Managers.WebSessionStore.Open(long, System.DateTimeOffset)` — `FROM WebSessions`
- READ — [Jondo.Unity.Server/Managers/WebSessionStore.cs:58](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/WebSessionStore.cs#L58) — `Jondo.Unity.Server.Managers.WebSessionStore.Resolve(string?, System.DateTimeOffset)` — `FROM WebSessions`
- READ — [Jondo.Unity.Server/Managers/WebSessionStore.cs:90](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/WebSessionStore.cs#L90) — `Jondo.Unity.Server.Managers.WebSessionStore.Count(long, System.DateTimeOffset)` — `FROM WebSessions`
- WRITE — [Jondo.Unity.Server/Managers/WebSessionStore.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/WebSessionStore.cs#L38) — `Jondo.Unity.Server.Managers.WebSessionStore.Open(long, System.DateTimeOffset)` — `DELETE FROM WebSessions`
- WRITE — [Jondo.Unity.Server/Managers/WebSessionStore.cs:40](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/WebSessionStore.cs#L40) — `Jondo.Unity.Server.Managers.WebSessionStore.Open(long, System.DateTimeOffset)` — `INSERT INTO WebSessions`
- WRITE — [Jondo.Unity.Server/Managers/WebSessionStore.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/WebSessionStore.cs#L43) — `Jondo.Unity.Server.Managers.WebSessionStore.Open(long, System.DateTimeOffset)` — `DELETE FROM WebSessions`
- DDL — [Jondo.Unity.Server/Managers/WebSessionStore.cs:107](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/WebSessionStore.cs#L107) — `Jondo.Unity.Server.Managers.WebSessionStore.Connect()` — `CREATE TABLE IF NOT EXISTS WebSessions`
- INDEX — [Jondo.Unity.Server/Managers/WebSessionStore.cs:113](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/WebSessionStore.cs#L113) — `Jondo.Unity.Server.Managers.WebSessionStore.Connect()` — `CREATE INDEX IF NOT EXISTS WebSessionsByAccount ON WebSessions (AccountId)`
- READ — [Jondo.Unity.Server.Tests/WebApiTests.cs:37](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/WebApiTests.cs#L37) — `Jondo.Unity.Server.Tests.WebApiTests.A_session_outlives_the_server_and_is_not_stored_readable()` (test source; not executed) — `FROM WebSessions`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("WebSessions");
SELECT COUNT(*) FROM "WebSessions";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
