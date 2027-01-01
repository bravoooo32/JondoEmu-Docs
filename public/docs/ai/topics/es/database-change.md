# Cambiar esquema de base de datos

Migración compatible, copia, datos existentes y regresión.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Ruta de ejecución
DatabaseManager realiza copias antes de migrar y crea/evoluciona tablas. Migraciones dedicadas en Database/Migrations; ejemplo InventoryBoxesMigration.Apply.

## Dónde modificar
Identificar base y tabla por accesos reales de lectura/escritura, no solo nombres. Mantener migración idempotente y esquema nuevo coherentes; actualizar consultas/lectores y conservar copias.

## Diagnóstico e invariantes
Probar esquema viejo, base nueva y segunda ejecución. Verificar datos, valores iniciales, fallo y restauración. Usar copia/base de pruebas, nunca producción.

## Pruebas a ejecutar
InventoryBoxesMigrationTests, CharacterColorsMigrationTests y ShortcutRowsMigrationTests según cambio. Leer docs/database-backups.md y Database/Migrations/README.md.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~MigrationTests"
```

Comando propuesto; no ejecutado aquí.

## Pinned sources
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:80](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L80)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:535](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L535)
- [Jondo.Unity.Server/Database/Migrations/InventoryBoxesMigration.cs:16](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/InventoryBoxesMigration.cs#L16)
- [Jondo.Unity.Server/Database/Migrations/README.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/README.md#L1)
- [docs/database-backups.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/database-backups.md#L1)
- [Jondo.Unity.Server.Tests/InventoryBoxesMigrationTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/InventoryBoxesMigrationTests.cs#L1)
