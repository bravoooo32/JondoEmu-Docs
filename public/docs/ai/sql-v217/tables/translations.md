# Translations — SQL / SQLite

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5. Evidence: **bundled-world**. [JSON](./translations.json) | [all static SQL references](../references/translations.json).

## Bundled world.db schema
Read-only metadata from [datos/world.zip](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/datos/world.zip); not a running server or migrated schema.

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Key | TEXT | no | 1 | — |
| Text | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: sqlite_autoindex_Translations_1 (Key) UNIQUE

## Static CREATE TABLE variants
Each literal was parsed by SQLite in isolation. These are declarations, not executed server migrations. Test-only definitions are not production proof.

### Test fixture
- CREATE — [Jondo.Unity.Tests/World/NpcReplyTextTests.cs:56](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/NpcReplyTextTests.cs#L56) — `Jondo.Unity.Tests.World.NpcReplyTextTests.Reload_is_independent_and_short_or_wildcard_prefixes_keep_their_meaning()` (test source; not executed)

| Column | Type | NOT NULL flag | PK position | Default |
|---|---|---|---|---|
| Key | TEXT | no | — | — |
| Text | TEXT | no | — | — |

Foreign keys: none in this schema

Indexes: none in this schema

## Static SQL read/write/migration candidates (36)
- READ — [Jondo.Unity.Server/Handlers/AlmanaxOfferingHandler.cs:400](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/AlmanaxOfferingHandler.cs#L400) — `Jondo.Unity.Server.Handlers.AlmanaxOfferingHandler.NameOf(int)` — `JOIN Translations`
- READ — [Jondo.Unity.Server/Handlers/AlmanaxOfferingHandler.cs:417](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/AlmanaxOfferingHandler.cs#L417) — `Jondo.Unity.Server.Handlers.AlmanaxOfferingHandler.Texts(System.Collections.Generic.IEnumerable<long>)` — `FROM Translations`
- READ — [Jondo.Unity.Server/Managers/CharacterStatistics.cs:105](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CharacterStatistics.cs#L105) — `Jondo.Unity.Server.Managers.CharacterStatistics.ItemName(long)` — `JOIN Translations`
- READ — [Jondo.Unity.Tests/Studio/DungeonsPageTests.cs:29](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Studio/DungeonsPageTests.cs#L29) — `Jondo.Unity.Tests.Studio.DungeonsPageTests.List_displays_and_searches_translations_before_selection_and_after_language_changes()` (test source; not executed) — `FROM Translations`
- READ — [Jondo.Unity.Tests/World/KanojedoTests.cs:259](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/KanojedoTests.cs#L259) — `Text(long)` (test source; not executed) — `FROM Translations`
- READ — [Jondo.Unity.Tests/World/LuminomachineTests.cs:230](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/LuminomachineTests.cs#L230) — `Text(long)` (test source; not executed) — `FROM Translations`

Only a bounded sample. A source location is not proof of execution or database ownership. Tests listed are candidates, not run.

## Read-only diagnosis
```sql
PRAGMA table_info("Translations");
SELECT COUNT(*) FROM "Translations";
```
Compare schema to the actual running-version database; do not infer the effective schema from a CREATE IF NOT EXISTS declaration. Back up before any write, inspect migrations and content loaders, and never write without verifying IDs, constraints, and the intended data source.
