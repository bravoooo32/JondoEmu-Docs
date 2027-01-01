# Rôles et autorisations

Comprendre les niveaux d’accès et les contrôles côté serveur.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Niveaux
| Valeur | Constante | Fonction |
| --- | --- | --- |
| 1 | Jugador | Joueur |
| 2 | Moderador | Modérateur |
| 3 | GameMasterPadawan | Assistance et événements |
| 4 | GameMaster | Actions sur personnages |
| 5 | Administrador | Administration du serveur |

Le rôle est persistant dans Accounts.Role. La méthode Roles.AlMenos compare le niveau du compte au minimum requis. Un élément visible ou masqué dans le client ne constitue pas une frontière de sécurité.

## Commandes et fenêtre admin
La vérification doit s’effectuer au serveur, où le token et les droits sont contrôlés. Le README décrit la fenêtre F10 (si le client est démarré par le launcher et le compte habilité), ainsi que le menu staff et F11. Vérifiez la compatibilité client.

## Pinned sources
- [Jondo.Unity.Contract/Roles.cs:17](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/Roles.cs#L17)
- [docs/role.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/role.md#L1)
- [README.md:994](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/README.md#L994)
- [docs/admin-window.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/admin-window.md#L1)
