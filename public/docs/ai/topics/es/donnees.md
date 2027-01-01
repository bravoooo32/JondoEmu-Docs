# Datos y bases SQLite

Identificar bases persistentes y datos de referencia.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Archivos de bases de datos
| Archivo | Función |
| --- | --- |
| world.db | Mundo y personajes Unity |
| auth.db | Cuentas y autenticación; puede compartirse |
| wakfu.db | Personajes Wakfu, junto a la base de cuentas |
| dofus2.db | Personajes Dofus 2.07, junto a cuentas |
| datos/world.zip | Archivo inicial del mundo |
Paths.cs centraliza las rutas. accounts.path puede enlazar instalaciones con una base de cuentas compartida.

## Inicialización
DatabaseManager.Initialize extrae el mundo inicial cuando es necesario, crea tablas y ejecuta migraciones. Se toma una copia coherente de las bases existentes antes de modificarlas. Consulte [copias de seguridad](sauvegardes.md).

## Tablas detectadas en DatabaseManager
See structured index: index/sql.jsonl

Las tablas se extrajeron de las instrucciones CREATE TABLE IF NOT EXISTS del archivo examinado, no de un esquema completo. Las importaciones, migraciones y otros archivos pueden crear más tablas.

## Pinned sources
- [Jondo.Unity.Core/Paths.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Core/Paths.cs#L59)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L20)
- [docs/database-backups.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/database-backups.md#L1)
- [README.md:1135](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/README.md#L1135)
- [docs/data.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/data.md#L1)
