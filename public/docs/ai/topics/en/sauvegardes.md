# Backups and restoration

Procedure and limits of built-in SQLite snapshots.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Automatic backups
DatabaseBackups creates consistent SQLite copies before initialization and migrations and verifies them with PRAGMA quick_check. Sets live in bases/backups/ under UTC timestamps. The guide states five complete sets are retained.

## Restoration
- Stop all instances using the databases.
- Keep a copy of existing databases and related files.
- Select a complete, verified set in bases/backups/.
- Follow database-backups.md for restoring files and handling WAL/SHM files.
- Restart in a test environment and verify characters, accounts and content.

## Supplementary strategy
Startup snapshots do not replace external backups. Plan separate copies of bases, config, content and custom mods, and regularly test restoration.

## Pinned sources
- [docs/database-backups.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/database-backups.md#L1)
- [Jondo.Unity.Server/Managers/DatabaseBackups.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseBackups.cs#L1)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L23)
