# SQL access and data impact

Index of table access occurrences in SQL strings and migrations.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Find a table
Occurrences are extracted only from C# strings and SQL files. CREATE, ALTER, DROP, INSERT, UPDATE, DELETE, FROM and JOIN are detected statically. Runtime-constructed queries can be missed; verify database and connection code. Tests are labeled separately.

See structured index: index/sql-access.jsonl

## For a change
Find writes and reads, follow consumers, then add a migration and targeted test if needed. In the pack: `python impact.py Characters --kind table`.

## Pinned sources
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:100](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L100)
- [Jondo.Unity.Server/Database/Migrations/README.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/README.md#L1)
