# Protocolo y compatibilidad

Comprender perfiles protobuf y cambios entre versiones de cliente.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Perfiles
Connection y Game tienen tipos estables y proyectos Wire con esquemas específicos de versión. Las conversiones se realizan mediante mappings; connection-protocol y game-protocol explican las decisiones y la regeneración.
Según protocol-targets.md, Game utiliza por defecto 3.6.10.10 y Connection 3.6.10.11.

## Seleccionar un perfil
```bash
dotnet build Jondo.Unity.Server -p:JondoProtocolTarget=3.8.1.2
```
Es el ejemplo oficial para el perfil beta. Compruebe los objetivos disponibles antes de compilar otra versión.

## Capturas
Los identificadores de mensajes pueden cambiar de un parche a otro. No traslade opcodes históricos entre versiones. Conserve la procedencia, el perfil y las pruebas; existen docs/opcodes.md y docs/protocol_fields.json. Los mensajes individuales no están documentados de forma exhaustiva aquí.

## Pinned sources
- [docs/connection-protocol.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/connection-protocol.md#L1)
- [docs/game-protocol.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/game-protocol.md#L1)
- [docs/protocol-targets.md:21](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/protocol-targets.md#L21)
- [docs/README.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/README.md#L1)
