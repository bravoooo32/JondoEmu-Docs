# Architecture générale

Vue d’ensemble des processus, bibliothèques et données.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Composants
Le launcher, le serveur et Studio sont des exécutables séparés. Le serveur référence des projets dédiés au protocole, au monde, au contrat partagé et aux autres clients. Studio est un éditeur du contenu ; il ne constitue pas un serveur de jeu.

See structured index: architecture.md

## Frontières
| Projet | Responsabilité repérable |
| --- | --- |
| Jondo.Unity.Server | Exécution du serveur, handlers, réseau, managers |
| Jondo.Unity.Core | Chemins, ports et versions communes |
| Jondo.Unity.Contract | Contrat partagé, rôles, interfaces de mods |
| Jondo.Unity.World | Code de contenu, cartes, quêtes et combats |
| Jondo.Unity.Protocol.* | Messages et conversions protocole |
| Jondo.Unity.Launcher | Lancement des clients et services du launcher |
| Jondo.Unity.Studio | Édition du contenu du monde |
| Jondo.Wakfu.Server | Implémentation serveur Wakfu |

## Démarrage du serveur
Dans Program.cs, StartServicesAndWaitAsync charge les bases puis initialise les managers (donjons, cartes, expérience, sorts, effets, métiers, interactifs…). Pour les sessions actives, voir [sessions](sessions.md).

## Pinned sources
- [Jondo.Unity.Server/Jondo.Unity.Server.csproj:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Jondo.Unity.Server.csproj#L55)
- [Jondo.Unity.Server/Program.cs:125](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Program.cs#L125)
- [Jondo.Unity.Contract/Contract.cs:6](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/Contract.cs#L6)
- [docs/decoupling.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/decoupling.md#L1)
- [README.md:1100](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/README.md#L1100)
