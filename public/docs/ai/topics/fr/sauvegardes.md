# Sauvegardes et restauration

Procédure et limites des snapshots SQLite intégrés.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Sauvegarde automatique
DatabaseBackups crée des copies SQLite cohérentes avant l’initialisation et les migrations, et vérifie chaque copie avec PRAGMA quick_check. Les ensembles sont placés dans bases/backups/ avec une date UTC. Le guide indique cinq ensembles complets conservés.

## Restauration
- Arrêtez toutes les instances qui utilisent les bases.
- Conservez une copie des bases actuelles et des fichiers connexes avant tout remplacement.
- Choisissez un ensemble complet et vérifié dans bases/backups/.
- Suivez database-backups.md pour replacer les fichiers et traiter les fichiers WAL/SHM associés.
- Redémarrez sur un environnement de test, vérifiez personnages, comptes et contenu.

## Stratégie complémentaire
Les snapshots au démarrage ne sont pas une sauvegarde externe. Planifiez des copies séparées de bases, config, content et mods personnalisés selon votre exploitation. Testez régulièrement la restauration.

## Pinned sources
- [docs/database-backups.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/database-backups.md#L1)
- [Jondo.Unity.Server/Managers/DatabaseBackups.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseBackups.cs#L1)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L23)
