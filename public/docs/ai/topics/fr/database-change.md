# Faire évoluer une base de données

Migration compatible, sauvegarde, données existantes et régression.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chemin d’exécution
DatabaseManager effectue des sauvegardes avant les migrations puis crée/évolue les tables. Les migrations dédiées se trouvent sous Database/Migrations ; InventoryBoxesMigration.Apply est un exemple.

## Où modifier
Identifier la base et la table à partir des accès réels (lecture/écriture), pas du seul nom de classe. Préparer migration idempotente et schéma neuf cohérents ; mettre à jour les requêtes/lectures concernées, sans supprimer les sauvegardes.

## Diagnostic et invariants
Tester une base à l’ancien schéma, une base fraîche et la seconde exécution de la migration. Vérifier données préservées, valeurs par défaut, échec et restauration. Utiliser une copie ou une base de test, jamais la production.

## Tests à exécuter
InventoryBoxesMigrationTests, CharacterColorsMigrationTests, ShortcutRowsMigrationTests selon la migration. Lire docs/database-backups.md et Database/Migrations/README.md.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~MigrationTests"
```

Commande proposée ; non exécutée ici.

## Pinned sources
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:80](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L80)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:535](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L535)
- [Jondo.Unity.Server/Database/Migrations/InventoryBoxesMigration.cs:16](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/InventoryBoxesMigration.cs#L16)
- [Jondo.Unity.Server/Database/Migrations/README.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/README.md#L1)
- [docs/database-backups.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/database-backups.md#L1)
- [Jondo.Unity.Server.Tests/InventoryBoxesMigrationTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/InventoryBoxesMigrationTests.cs#L1)
