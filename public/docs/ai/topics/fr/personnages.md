# Personnages, objets et progression

Inventaire, équipement, statistiques et persistance.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Personnage et inventaire
Dans la base monde, DatabaseManager crée notamment Characters et CharacterItems. Les changements sur un personnage actif doivent respecter le contexte de session ; le stockage et la notification au client sont des aspects différents.

## Points de lecture
Les classes Equipment, ItemGains et CharacterStatistics orientent l’étude de l’équipement, des gains d’objets et des statistiques. Pour les règles précises d’un objet, examinez les données, le code et les tests, pas seulement le nom du fichier.

## Administration
Les commandes d’objets ont un contrôle de rôle. Les détails vérifiés des syntaxes .item, .itemset et .receta sont regroupés dans [commandes administrateur](commandes.md).

## Pinned sources
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:100](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L100)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:304](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L304)
- [Jondo.Unity.Server/Managers/Equipment.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Equipment.cs#L1)
- [docs/character-statistics.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/character-statistics.md#L1)
- [docs/item-commands.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/item-commands.md#L1)
