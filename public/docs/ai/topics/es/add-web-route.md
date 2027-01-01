# Añadir una ruta HTTP

Separar Web API, control, autenticación y contrato JSON.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Ruta de ejecución
HaapiServer distribuye a WebApi.Handles/RespondAsync o ControlApi. WebApi.Read analiza método, ruta y token Bearer; RespondAsync selecciona rutas. Only comprueba método; Account y Administrator controlan acceso.

## Dónde modificar
Añadir ruta al dispatcher correcto; usar rama admin para privilegios, validar JSON y reutilizar servicios. Actualizar docs/web-api.md. Para mods, RegisterAuthenticatedControlRoute.

## Diagnóstico e invariantes
Probar método incorrecto, token ausente/caducado, rol insuficiente, cuerpo inválido, recurso ausente y éxito. No exponer secretos ni saltar controles en rutas de prueba. Web API está orientada al backend, sin cabecera CORS.

## Pruebas a ejecutar
WebApiTests: leer fixtures, extender contrato y reproducir HTTP.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~WebApiTests"
```

Comando propuesto; no ejecutado aquí.

## Pinned sources
- [Jondo.Unity.Server/Network/HaapiServer.cs:226](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/HaapiServer.cs#L226)
- [Jondo.Unity.Server/Network/WebApi.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/WebApi.cs#L42)
- [Jondo.Unity.Server/Network/WebApi.cs:51](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/WebApi.cs#L51)
- [Jondo.Unity.Server/Network/WebApi.cs:78](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/WebApi.cs#L78)
- [Jondo.Unity.Server/Network/ControlApi.cs:69](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/ControlApi.cs#L69)
- [Jondo.Unity.Contract/IServerMod.cs:82](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/IServerMod.cs#L82)
- [docs/web-api.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/web-api.md#L1)
- [Jondo.Unity.Server.Tests/WebApiTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/WebApiTests.cs#L1)
