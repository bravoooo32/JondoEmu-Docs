# Sessions and networking

Understand player isolation and message routing.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Per-session state
The session architecture prevents clients from sharing one global character state. GameSession represents the network session; SessionRegistry maintains sessions and supports lookup of characters, map audiences and players in the world.

## Session operations
| Declaration | Purpose |
| --- | --- |
| Register(GameSession) | Register a session |
| InWorld() | List sessions in the world |
| FindByCharacter(long) | Find a character's session |
| OnMap(long) | Select sessions on a map |
| BroadcastToMapAsync(...) | Send to the map audience |
| Issue(...) / Redeem(...) | Issue / redeem a ticket |

## Points to check
Do not use one session's variables to answer a different session. Check handler context, recipients and lifecycle when changing network code. See [protocol](protocole.md).

## Pinned sources
- [docs/sessions.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/sessions.md#L1)
- [Jondo.Unity.Server/Network/SessionRegistry.cs:24](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/SessionRegistry.cs#L24)
- [Jondo.Unity.Server/Network/SessionRegistry.cs:165](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/SessionRegistry.cs#L165)
- [Jondo.Unity.Server/Network/SessionRegistry.cs:289](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/SessionRegistry.cs#L289)
- [Jondo.Unity.Server/Network/SessionRegistry.cs:383](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/SessionRegistry.cs#L383)
