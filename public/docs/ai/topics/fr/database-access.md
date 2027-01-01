# Accès SQL et impact sur les données

Index des occurrences d’accès aux tables dans les chaînes SQL et migrations.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chercher une table
Les occurrences sont extraites uniquement de chaînes C# et de fichiers SQL. CREATE, ALTER, DROP, INSERT, UPDATE, DELETE, FROM et JOIN sont repérés statiquement. Les requêtes construites à l’exécution peuvent échapper à cet index : vérifiez la base concernée et le code d’ouverture de connexion. Les tests sont identifiés séparément.

See structured index: index/sql-access.jsonl

## Pour une modification
Rechercher les écritures et lectures de la table, suivre le code qui les utilise, puis ajouter une migration et un test ciblé si besoin. Dans le pack : `python impact.py Characters --kind table`.

## Pinned sources
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:100](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L100)
- [Jondo.Unity.Server/Database/Migrations/README.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/README.md#L1)
