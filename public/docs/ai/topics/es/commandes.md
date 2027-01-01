# Comandos de administración

Catálogo de comandos nativos y roles extraídos del código.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Comandos de objetos
Los tres comandos siguientes están documentados como exclusivos de administrador (rol 5).
```text
.item <item-template-id> [quantity] [max|random]
.itemset <item-set-id>
.receta <item-template-id> [times]
```
.item usa el identificador de plantilla, .itemset selecciona un conjunto y .receta entrega los ingredientes de una receta. Consulte item-commands.md para los argumentos exactos.

## Catálogo de CommandHandler
See structured index: index/commands.json

La tabla se extrae de Uso y HaceFalta en CommandHandler.cs. Administrador es el rol por defecto cuando no se define otro en la tabla de permisos. Puede haber comprobaciones adicionales en la implementación; no se incluyen comandos de extensiones ni alias dinámicos.

## Pinned sources
- [docs/item-commands.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/item-commands.md#L1)
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:46](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L46)
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:122](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L122)
- [Jondo.Unity.Server/Handlers/CommandHandler.Admin.cs:164](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.Admin.cs#L164)
