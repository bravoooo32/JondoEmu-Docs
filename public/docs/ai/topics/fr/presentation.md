# Présentation du projet

Objectifs, périmètre et versions des clients pris en charge.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Qu’est-ce que JondoEmu ?
JondoEmu est un émulateur de serveur open source développé en C# sur .NET 10. Il fournit une infrastructure pour plusieurs clients de jeu, avec un serveur, un lanceur et un éditeur de monde séparés. Le dépôt est publié sous licence MIT.

## Versions de jeu
| Client | Statut indiqué par le projet | Particularité |
| --- | --- | --- |
| Dofus 3.6.10.11 / 3.6.10.10 | Principal | Profil stable ; mods client prévus |
| Dofus 3.8.2.5 | Expérimental | Profil protocolaire distinct |
| Dofus 2.07 (2.7.6) | Expérimental | Frontend Flash distinct |
| Wakfu 1.94.3 | Expérimental | Serveur et protocole Wakfu |

Le fichier `GameVersion.cs` définit les versions offertes par le launcher. Les comptes sont partagés selon la configuration, mais les personnages de clients incompatibles sont séparés. Ne pas confondre version de client, tag de release et révision du code.

## Lire la documentation
Commencez par [l’installation](installation.md) puis [l’architecture](architecture.md) pour repérer les composants. Pour retrouver un fichier ou une déclaration, utilisez [l’index des références](references.md).

## Pinned sources
- [README.md:9](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/README.md#L9)
- [Jondo.Unity.Core/GameVersion.cs:12](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Core/GameVersion.cs#L12)
- [LICENSE:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/LICENSE#L1)
