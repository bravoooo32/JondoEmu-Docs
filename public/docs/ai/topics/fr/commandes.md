# Commandes administrateur

Catalogue des commandes natives et permissions issues du code.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: verifie

## Commandes d’objets
Les trois commandes ci-dessous sont explicitement documentées comme réservées au rôle Administrador (5).
```text
.item <item-template-id> [quantity] [max|random]
.itemset <item-set-id>
.receta <item-template-id> [times]
```
La commande .item utilise l’identifiant du template ; .itemset cible un ensemble et .receta ajoute les ingrédients d’une recette. Vérifiez les paramètres dans item-commands.md.

## Catalogue issu de CommandHandler
See structured index: index/commands.json

Le tableau est extrait des dictionnaires Uso et HaceFalta de CommandHandler.cs. Le rôle par défaut Administrador s'applique aux noms absents de la table des permissions ; certaines commandes peuvent être soumises à des contrôles supplémentaires dans leur implémentation. Les extensions et alias dynamiques ne sont pas inclus.

## Pinned sources
- [docs/item-commands.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/item-commands.md#L1)
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:46](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L46)
- [Jondo.Unity.Server/Handlers/CommandHandler.cs:122](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.cs#L122)
- [Jondo.Unity.Server/Handlers/CommandHandler.Admin.cs:164](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CommandHandler.Admin.cs#L164)
