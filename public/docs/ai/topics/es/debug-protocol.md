# Depurar un mensaje de red

De mensaje rechazado a perfil, despacho y eventos.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Ruta de ejecución
GameNodeProxy decodifica tramas y registra rechazos mediante RequestDiagnostics. Prueba dispatchers de mensajes tipados; PlayerActionDispatch comprueba GameEntryDispatch.IsAllowed y usa SessionContext.Push. GameSession.SendAsync emite eventos.

## Dónde modificar
Localizar tipo exacto en Protocol.Game/Connection y perfil en docs/protocol-targets.md. Si falla decodificación, comprobar mapping/perfil antes del handler; si falta handler, añadir despacho adecuado.

## Diagnóstico e invariantes
Registrar correlación, fase y versión cliente. No asumir alias de otro perfil. Verificar autorización previa a mutación y forma de respuesta. No registrar secretos.

## Pruebas a ejecutar
RequestDiagnosticsTests y suites de despacho pertinentes; mappings en Protocol.Game.Tests.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~RequestDiagnosticsTests"
```

Comando propuesto; no ejecutado aquí.

## Pinned sources
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:444](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L444)
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:570](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L570)
- [Jondo.Unity.Server/Network/PlayerActionDispatch.cs:9](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L9)
- [Jondo.Unity.Server/Network/GameEntryDispatch.cs:8](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryDispatch.cs#L8)
- [Jondo.Unity.Server/Network/GameSession.cs:152](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameSession.cs#L152)
- [Jondo.Unity.Server/Network/RequestDiagnostics.cs:13](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L13)
- [docs/protocol-targets.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/protocol-targets.md#L1)
- [Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs#L1)
