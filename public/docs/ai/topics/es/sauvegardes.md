# Copias de seguridad y restauración

Procedimiento y límites de los snapshots SQLite integrados.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Copia automática
DatabaseBackups crea copias SQLite coherentes antes de inicialización y migraciones, y las verifica con PRAGMA quick_check. Los conjuntos se guardan en bases/backups/ con fecha UTC. La guía indica cinco conjuntos completos conservados.

## Restauración
- Detenga todas las instancias que usan las bases.
- Conserve una copia de las bases actuales y archivos relacionados.
- Seleccione un conjunto completo y verificado de bases/backups/.
- Siga database-backups.md para restaurar archivos y gestionar WAL/SHM.
- Reinicie en un entorno de prueba y verifique personajes, cuentas y contenido.

## Estrategia complementaria
Los snapshots de arranque no sustituyen copias externas. Planifique copias separadas de bases, config, content y mods personalizados, y pruebe periódicamente la restauración.

## Pinned sources
- [docs/database-backups.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/database-backups.md#L1)
- [Jondo.Unity.Server/Managers/DatabaseBackups.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseBackups.cs#L1)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L23)
