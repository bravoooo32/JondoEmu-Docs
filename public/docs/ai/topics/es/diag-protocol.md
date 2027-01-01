# Acción sin respuesta o funciona solo en una versión

Una interacción falla o no responde en 3.6 o 3.8 mientras funciona en otro perfil.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Información que recopilar
- Versión completa cliente y GameCodec.JondoVersion compilado, commit, mensaje estable si se conoce, alias, UID, fase, razón de rechazo y acción reproducible. Quitar secretos y contenido del usuario.
- Determinar si la petición se decodifica, despacha, muta el estado y devuelve mensaje legible.
## Árbol de diagnóstico — comprobar en este orden
1. Revisar docs/protocol-targets.md y GameCodec.JondoVersion: juego predeterminado 3.6.10.10, conexión 3.6.10.11; perfiles 3.8 seleccionan sus esquemas al compilar. No mezclar alias.
2. Si rechazo antes de despacho, seguir GameNodeProxy y RequestDiagnostics.Describe/Record: buscar packet.rejected, profile, alias, UID, reason. missing_mapping y missing_handler son capas distintas; consultar correspondencias por versión.
3. Si hay correspondencia y handler, comprobar GameEntryDispatch.IsAllowed, lógica, estado posterior y writer/codec de retorno. No desactivar interacción ni permisos para evitar fallo del perfil.
## Validación e invariantes
- Repetir acción equivalente por perfil, verificar tipo estable, campos y UID/evento; ejecutar pruebas codec del perfil y reproducción cliente.
- No declarar validación 3.8 a partir de las 311 pruebas V3 del perfil predeterminado.
## Precedente documentado
RequestDiagnosticsTests cubre peticiones desconocidas, alias, perfil y UID con signo, y verifica que no se registra contenido del usuario.
## Herramientas de búsqueda IA
```bash
python impact.py RequestDiagnostics --depth 2
python impact.py GameNodeProxy --depth 2
python impact.py GameCodec --depth 2
python impact.py GameEntryDispatch --depth 2
```
## Pruebas candidatas, no ejecutadas aquí
- `RequestDiagnosticsTests` — `Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs:30`
- `RequestDiagnosticsTests` — `Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs:87`
- `CodecTests` — `Jondo.Unity.Protocol.Game.Tests/CodecTests.cs:79`
```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~RequestDiagnosticsTests"
dotnet test Jondo.Unity.Protocol.Game.Tests -c Release --filter "FullyQualifiedName~CodecTests"
```
## Guías relacionadas
- [Depurar un mensaje de red](debug-protocol.md)
- [Correspondencias del protocolo por versión](protocol-maps.md)
- [Cobertura y pruebas ejecutadas](validation-v3.md)

## Pinned sources
- [docs/protocol-targets.md:24](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/protocol-targets.md#L24)
- [Jondo.Unity.Protocol.Game.Wire/GameCodec.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/GameCodec.cs#L19)
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:444](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L444)
- [Jondo.Unity.Server/Network/RequestDiagnostics.cs:13](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L13)
- [Jondo.Unity.Server/Network/RequestDiagnostics.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L32)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:2161](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L2161)
- [Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs:30](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs#L30)
- [Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs:87](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs#L87)
- [Jondo.Unity.Protocol.Game.Tests/CodecTests.cs:79](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Tests/CodecTests.cs#L79)
