# Configuration et ports

Repérer les paramètres, fichiers persistants et ports internes.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Répertoires
Le module Core centralise la résolution des chemins. Le dossier `datos/` contient les ressources distribuées, `bases/` les bases persistantes, `config/` les réglages et `mods/` les extensions. Le root peut être déterminé par `.jondo-root` et la variable `JONDO_EMULATOR_ROOT` dans les usages documentés.

## Ports internes
| Constante dans ServerPorts | Port | Usage |
| --- | --- | --- |
| Game | 5555 | Jeu et connexion |
| GameNode | 5556 | Compatibilité / nœud de jeu |
| Chat | 6337 | Chat |
| Haapi | 8888 | HAAPI, contrôle et Web API |
| Zaap | 15881 | Zaap |
| Wakfu | 5558 | Wakfu |

Ce sont les ports internes, pas une obligation de publication sur Internet. Docker permet de mapper des ports hôte différents. La configuration du launcher doit correspondre aux ports publics.

## Réglages d’exploitation
`config/server_settings.json` est notamment utilisé pour sélectionner les extensions serveur via `ServerMods`. Pour connaître les réglages exacts de votre version, consultez la classe ServerSettings et la documentation desktop. Ne remplacez pas tout le fichier pour modifier un seul réglage.

## Pinned sources
- [Jondo.Unity.Core/ServerPorts.cs:4](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Core/ServerPorts.cs#L4)
- [Jondo.Unity.Core/Paths.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Core/Paths.cs#L59)
- [Jondo.Unity.Server/ServerSettings.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/ServerSettings.cs#L1)
- [docker-compose.yml:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docker-compose.yml#L23)
- [docs/server-desktop.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/server-desktop.md#L1)
