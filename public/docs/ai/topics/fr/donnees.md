# Données et bases SQLite

Identifier les bases persistantes et les données de référence.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Fichiers
| Fichier | Rôle |
| --- | --- |
| world.db | Données du monde et personnages Unity |
| auth.db | Comptes et authentification ; peut être partagé |
| wakfu.db | Personnages Wakfu, à côté de la base des comptes |
| dofus2.db | Personnages Dofus 2.07, à côté de la base des comptes |
| datos/world.zip | Archive initiale du monde |

Les chemins sont centralisés dans Paths.cs. Le fichier accounts.path peut relier plusieurs installations à une base de comptes commune.

## Initialisation
DatabaseManager.Initialize extrait le monde initial si nécessaire, crée les tables et réalise les migrations. Le processus prend un snapshot des bases existantes avant modification. Voir [sauvegardes](sauvegardes.md).

## Tables repérées dans DatabaseManager
See structured index: index/sql.jsonl

Cette liste est extraite des instructions CREATE TABLE IF NOT EXISTS du fichier analysé ; ce n’est pas le schéma SQLite complet. Les tables importées, les migrations et les autres fichiers peuvent en créer davantage.

## Pinned sources
- [Jondo.Unity.Core/Paths.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Core/Paths.cs#L59)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L20)
- [docs/database-backups.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/database-backups.md#L1)
- [README.md:1135](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/README.md#L1135)
- [docs/data.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/data.md#L1)
