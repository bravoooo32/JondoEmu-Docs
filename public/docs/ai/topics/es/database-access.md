# Accesos SQL e impacto de datos

Índice de accesos a tablas en cadenas SQL y migraciones.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Buscar una tabla
Ocurrencias extraídas solo de cadenas C# y archivos SQL. CREATE, ALTER, DROP, INSERT, UPDATE, DELETE, FROM y JOIN se detectan estáticamente. Consultas dinámicas pueden faltar; verificar base y conexión. Pruebas identificadas aparte.

See structured index: index/sql-access.jsonl

## Para un cambio
Buscar escrituras y lecturas, seguir consumidores y añadir migración/prueba si procede. En paquete: `python impact.py Characters --kind table`.

## Pinned sources
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:100](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L100)
- [Jondo.Unity.Server/Database/Migrations/README.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Database/Migrations/README.md#L1)
