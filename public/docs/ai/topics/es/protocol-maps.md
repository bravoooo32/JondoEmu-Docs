# Correspondencias del protocolo por versión

Alias de red y nombres estables declarados por perfil.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Buscar mensaje
Correspondencias proceden de Mappings y Profiles, no de tráfico observado. Filtrar por perfil para no mezclar 3.6 y 3.8. Nombres estables pueden tener varios alias; verificar campos y oneofs en fuente.

See structured index: index/protocol-mappings.jsonl

## Diagnóstico
Buscar nombre estable, seleccionar perfil y seguir despacho C#. En paquete: `python impact.py ObjectUseRequest --kind message`.

## Pinned sources
- [docs/protocol-targets.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/protocol-targets.md#L1)
- [Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json:6](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L6)
- [Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json:6](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L6)
