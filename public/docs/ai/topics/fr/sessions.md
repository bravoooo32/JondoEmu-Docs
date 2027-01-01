# Sessions et réseau

Comprendre l’isolation des joueurs et le routage des messages.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## État par session
L’architecture des sessions évite qu’un état global de personnage soit partagé entre les clients. GameSession représente la session réseau ; SessionRegistry tient les sessions et permet de retrouver un personnage, l’audience d’une carte ou les joueurs présents dans le monde.

## Point d’entrée et diffusion
| Déclaration relevée | Utilité |
| --- | --- |
| Register(GameSession) | Enregistrer une session |
| InWorld() | Lister les sessions dans le monde |
| FindByCharacter(long) | Retrouver la session d’un personnage |
| OnMap(long) | Sélectionner les sessions sur une carte |
| BroadcastToMapAsync(...) | Envoyer à l’audience de la carte |
| Issue(...) / Redeem(...) | Émettre / consommer un ticket |

## Points de vigilance
Ne pas utiliser les variables d’une session pour répondre à une autre. Examiner le contexte du handler, le destinataire et la gestion du cycle de vie lors de modifications réseau. Voir [protocole](protocole.md).

## Pinned sources
- [docs/sessions.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/sessions.md#L1)
- [Jondo.Unity.Server/Network/SessionRegistry.cs:24](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/SessionRegistry.cs#L24)
- [Jondo.Unity.Server/Network/SessionRegistry.cs:165](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/SessionRegistry.cs#L165)
- [Jondo.Unity.Server/Network/SessionRegistry.cs:289](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/SessionRegistry.cs#L289)
- [Jondo.Unity.Server/Network/SessionRegistry.cs:383](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/SessionRegistry.cs#L383)
