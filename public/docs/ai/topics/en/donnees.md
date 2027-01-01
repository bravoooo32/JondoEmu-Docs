# Data and SQLite databases

Identify persistent databases and reference data.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Database files
| File | Purpose |
| --- | --- |
| world.db | World data and Unity characters |
| auth.db | Accounts and authentication; may be shared |
| wakfu.db | Wakfu characters, next to the accounts database |
| dofus2.db | Dofus 2.07 characters, next to accounts |
| datos/world.zip | Initial world archive |
Paths.cs centralizes paths. accounts.path may link several installations to shared accounts.

## Initialization
DatabaseManager.Initialize extracts the initial world as needed, creates tables and runs migrations. Existing databases are snapshotted before modification. See [backups](sauvegardes.md).

## Tables found in DatabaseManager
See structured index: index/sql.jsonl

These tables were extracted from CREATE TABLE IF NOT EXISTS statements in the inspected file, not from a complete SQLite schema. Imports, migrations and other files can create more tables.

## Pinned sources
- [Jondo.Unity.Core/Paths.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Core/Paths.cs#L59)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L20)
- [docs/database-backups.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/database-backups.md#L1)
- [README.md:1135](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/README.md#L1135)
- [docs/data.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/data.md#L1)
