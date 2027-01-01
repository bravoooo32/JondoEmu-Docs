# Añadir un ajuste del servidor

Propiedad, valor predeterminado, lectura, escritura y consumidor real.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Ruta de ejecución
ServerSettings.Current usa Load; LoadAtStartup y Read cargan, Save persiste. UseForTests permite ajustes de prueba. ModSettings tiene ruta propia.

## Dónde modificar
Añadir propiedad coherente e identificar consumidor real; decidir reinicio o lectura en vivo examinándolo. Para extensión usar configuración dedicada, no campo global arbitrario.

## Diagnóstico e invariantes
Probar archivo antiguo sin propiedad, valor predeterminado, inválido, ida/vuelta y comportamiento. Revisar UI/API que expone ajuste; no asumir recarga en vivo.

## Pruebas a ejecutar
ModConfigFilesTests y ModSettingsSchemaTests para módulos; prueba del sistema de negocio para ajuste global.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~ModConfigFilesTests|FullyQualifiedName~ModSettingsSchemaTests"
```

Comando propuesto; no ejecutado aquí.

## Pinned sources
- [Jondo.Unity.Server/ServerSettings.cs:282](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/ServerSettings.cs#L282)
- [Jondo.Unity.Server/ServerSettings.cs:320](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/ServerSettings.cs#L320)
- [Jondo.Unity.Server/ServerSettings.cs:336](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/ServerSettings.cs#L336)
- [Jondo.Unity.Server/ServerSettings.cs:427](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/ServerSettings.cs#L427)
- [Jondo.Unity.Server/ServerSettings.cs:476](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/ServerSettings.cs#L476)
- [Jondo.Unity.Server.Tests/ModConfigFilesTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ModConfigFilesTests.cs#L1)
- [Jondo.Unity.Server.Tests/ModSettingsSchemaTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ModSettingsSchemaTests.cs#L1)
