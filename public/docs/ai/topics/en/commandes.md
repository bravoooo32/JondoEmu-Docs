# Administration commands

Native command catalog and roles extracted from code.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Item commands
The following three commands are documented as administrator-only (role 5).
```text
.item <item-template-id> [quantity] [max|random]
.itemset <item-set-id>
.receta <item-template-id> [times]
```
.item uses an item template ID, .itemset targets a set and .receta grants recipe ingredients. See item-commands.md for exact arguments.

## CommandHandler catalog
See structured index: index/commands.json

The table is extracted from Uso and HaceFalta in CommandHandler.cs. Administrador is the default for names missing from the permissions table. Implementations may perform additional checks; dynamic extension commands and aliases are excluded.

## Pinned sources
- [docs/item-commands.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/item-commands.md#L1)
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:46](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L46)
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:122](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L122)
- [Jondo.Unity.Server/Handlers/CommandHandler.Admin.cs:164](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.Admin.cs#L164)
