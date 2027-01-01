# Acción sin respuesta o funciona solo en una versión

**diag-protocol · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Objetivo
Una interacción falla o no responde en 3.6 o 3.8 mientras funciona en otro perfil.

## Recopilar
- Versión completa cliente y GameCodec.JondoVersion compilado, commit, mensaje estable si se conoce, alias, UID, fase, razón de rechazo y acción reproducible. Quitar secretos y contenido del usuario.
- Determinar si la petición se decodifica, despacha, muta el estado y devuelve mensaje legible.

## Diagnóstico / flujo
1. Revisar docs/protocol-targets.md y GameCodec.JondoVersion: juego predeterminado 3.6.10.10, conexión 3.6.10.11; perfiles 3.8 seleccionan sus esquemas al compilar. No mezclar alias.
2. Si rechazo antes de despacho, seguir GameNodeProxy y RequestDiagnostics.Describe/Record: buscar packet.rejected, profile, alias, UID, reason. missing_mapping y missing_handler son capas distintas; consultar correspondencias por versión.
3. Si hay correspondencia y handler, comprobar GameEntryDispatch.IsAllowed, lógica, estado posterior y writer/codec de retorno. No desactivar interacción ni permisos para evitar fallo del perfil.

## Evidencia del código
- [docs/protocol-targets.md:24](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/protocol-targets.md#L24) — 3.6.10.10
- [Jondo.Unity.Protocol.Game.Wire/GameCodec.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/GameCodec.cs#L19) — 3.6.10.10
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:444](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L444) — RequestDiagnostics.Describe
- [Jondo.Unity.Server/Network/RequestDiagnostics.cs:13](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L13) — Describe
- [Jondo.Unity.Server/Network/RequestDiagnostics.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L32) — Record
- [Jondo.Unity.Server/Handlers/FightHandler.cs:2161](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L2161) — GameEntryDispatch.IsAllowed

## Datos y persistencia
—


## Pruebas candidatas (no ejecutadas)
- [Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs:30](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs#L30) — Unmapped_requests
- [Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs:87](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs#L87) — Typed_request_metadata
- [Jondo.Unity.Protocol.Game.Tests/CodecTests.cs:79](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Tests/CodecTests.cs#L79) — Bad_frames_unknown

## Límites / invariantes
- Repetir acción equivalente por perfil, verificar tipo estable, campos y UID/evento; ejecutar pruebas codec del perfil y reproducción cliente.
- No declarar validación 3.8 a partir de las 311 pruebas V3 del perfil predeterminado.
RequestDiagnosticsTests cubre peticiones desconocidas, alias, perfil y UID con signo, y verifica que no se registra contenido del usuario.

## Grafo V215: llamadas, llamadores e impactos
[Grafo V215: llamadas, llamadores e impactos](../graph/diag-protocol.md) · [JSON](../graph/diag-protocol.json). 5 selected roots, 5/6 evidence positions mapped to a containing declaration. No runtime tests.

[Guía detallada existente](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/es/diag-protocol.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/es/diag-protocol.md).

## Contrato de verificación
No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.
