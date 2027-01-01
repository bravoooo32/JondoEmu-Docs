# Change a database schema

Compatible migration, backup, existing data and regression.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Execution path
DatabaseManager performs backups before migration, then creates/evolves tables. Dedicated migrations live in Database/Migrations; InventoryBoxesMigration.Apply is an example.

## Where to change
Identify database and table via actual read/write accesses, not class name alone. Keep idempotent migration and fresh schema consistent; update affected queries/readers and preserve backups.

## Diagnosis and invariants
Test old schema, fresh database and second migration run. Verify preserved data, defaults, failure and restoration. Work on a copy or test database, never production.

## Tests to run
InventoryBoxesMigrationTests, CharacterColorsMigrationTests, ShortcutRowsMigrationTests as applicable. Read docs/database-backups.md and Database/Migrations/README.md.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~MigrationTests"
```

Suggested command; not run here.

## Pinned sources
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:80](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L80)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:535](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L535)
- [Jondo.Unity.Server/Database/Migrations/InventoryBoxesMigration.cs:16](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/InventoryBoxesMigration.cs#L16)
- [Jondo.Unity.Server/Database/Migrations/README.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/README.md#L1)
- [docs/database-backups.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/database-backups.md#L1)
- [Jondo.Unity.Server.Tests/InventoryBoxesMigrationTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/InventoryBoxesMigrationTests.cs#L1)
