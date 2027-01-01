# Dofus2LevelWarnings — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **code-ddl**. [JSON](./dofus2levelwarnings.json) | [all static SQL references](../references/dofus2levelwarnings.json).

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Non-test source
- CREATE — [Jondo.Unity.Server/Dofus2/Dofus2SocialFriends.cs:156](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2SocialFriends.cs#L156) — `Jondo.Unity.Server.Dofus2.Dofus2Social.OpenWarnings()`

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| AccountId | INTEGER | yes | 1 | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (4)
- READ — [Jondo.Unity.Server/Dofus2/Dofus2SocialFriends.cs:143](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2SocialFriends.cs#L143) — `Jondo.Unity.Server.Dofus2.Dofus2Social.WarnsOnLevelGain(long)` — `FROM Dofus2LevelWarnings`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2SocialFriends.cs:131](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2SocialFriends.cs#L131) — `Jondo.Unity.Server.Dofus2.Dofus2Social.WarnOnLevelGainAsync(Jondo.Unity.Server.Dofus2.Dofus2Player, bool)` — `INSERT OR IGNORE INTO Dofus2LevelWarnings`
- WRITE — [Jondo.Unity.Server/Dofus2/Dofus2SocialFriends.cs:132](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2SocialFriends.cs#L132) — `Jondo.Unity.Server.Dofus2.Dofus2Social.WarnOnLevelGainAsync(Jondo.Unity.Server.Dofus2.Dofus2Player, bool)` — `DELETE FROM Dofus2LevelWarnings`
- DDL — [Jondo.Unity.Server/Dofus2/Dofus2SocialFriends.cs:156](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Dofus2/Dofus2SocialFriends.cs#L156) — `Jondo.Unity.Server.Dofus2.Dofus2Social.OpenWarnings()` — `CREATE TABLE IF NOT EXISTS Dofus2LevelWarnings`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Dofus2LevelWarnings");
SELECT COUNT(*) FROM "Dofus2LevelWarnings";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
