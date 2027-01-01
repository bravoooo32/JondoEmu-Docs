# Añadir un comando de administrador

Registro, permisos, despacho, respuesta y prueba negativa.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Ruta de ejecución
CommandHandler define Uso, HaceFalta y Names; TryHandleAsync distribuye comandos. Los de staff usan también CommandHandler.Admin.cs. .item llega a ItemAsync. RegisterModCommand ofrece extensión.

## Dónde modificar
Elegir módulo con RegisterCommand del contrato, o comando integrado con uso, rol mínimo, categoría y despacho coherentes. Reutilizar servicios y no saltar permisos.

## Diagnóstico e invariantes
Probar desconocido, rol insuficiente, argumentos ausentes/inválidos, éxito y ninguna mutación al rechazar. Para .item verificar actor y servicio de inventario. Revisar respuestas localizadas.

## Pruebas a ejecutar
AdminCommandTests y RolledItemCapTests. Para mods consultar ServerModLoaderTests (otro proyecto).

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~AdminCommandTests|FullyQualifiedName~RolledItemCapTests"
```

Comando propuesto; no ejecutado aquí.

## Pinned sources
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:48](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L48)
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:126](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L126)
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:271](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L271)
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:326](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L326)
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:482](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L482)
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:1182](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L1182)
- [Jondo.Unity.Server/Handlers/CommandHandler.Admin.cs:164](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.Admin.cs#L164)
- [Jondo.Unity.Contract/IServerMod.cs:89](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/IServerMod.cs#L89)
- [Jondo.Unity.Tests/Commands/AdminCommandTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Commands/AdminCommandTests.cs#L1)
