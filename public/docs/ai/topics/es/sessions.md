# Sesiones y red

Comprender el aislamiento de jugadores y el envío de mensajes.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Estado por sesión
La arquitectura evita que varios clientes compartan un estado global del personaje. GameSession representa la sesión de red; SessionRegistry mantiene las sesiones y permite encontrar personajes, destinatarios de un mapa y jugadores presentes en el mundo.

## Operaciones de sesión
| Declaración | Uso |
| --- | --- |
| Register(GameSession) | Registrar una sesión |
| InWorld() | Listar sesiones en el mundo |
| FindByCharacter(long) | Localizar la sesión de un personaje |
| OnMap(long) | Seleccionar sesiones de un mapa |
| BroadcastToMapAsync(...) | Enviar a los destinatarios del mapa |
| Issue(...) / Redeem(...) | Emitir / canjear un ticket |

## Precauciones
No utilice variables de una sesión para responder a otra. Compruebe el contexto del handler, los destinatarios y el ciclo de vida al modificar la red. Consulte [protocolo](protocole.md).

## Pinned sources
- [docs/sessions.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/sessions.md#L1)
- [Jondo.Unity.Server/Network/SessionRegistry.cs:24](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/SessionRegistry.cs#L24)
- [Jondo.Unity.Server/Network/SessionRegistry.cs:165](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/SessionRegistry.cs#L165)
- [Jondo.Unity.Server/Network/SessionRegistry.cs:289](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/SessionRegistry.cs#L289)
- [Jondo.Unity.Server/Network/SessionRegistry.cs:383](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/SessionRegistry.cs#L383)
