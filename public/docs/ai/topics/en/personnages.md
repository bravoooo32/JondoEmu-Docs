# Characters, items and progression

Inventory, equipment, statistics and persistence.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Character and inventory
DatabaseManager creates Characters and CharacterItems in the world database. Changes to an active character must respect the session context; persistence and client notifications are different concerns.

## Entry points
Equipment, ItemGains and CharacterStatistics are useful for studying equipment, item gains and statistics. Verify precise item rules against data, code and tests, not filenames alone.

## Administration
Item commands enforce role checks. The verified syntax of .item, .itemset and .receta is in [administration commands](commandes.md).

## Pinned sources
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:100](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L100)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:304](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L304)
- [Jondo.Unity.Server/Managers/Equipment.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Equipment.cs#L1)
- [docs/character-statistics.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/character-statistics.md#L1)
- [docs/item-commands.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/item-commands.md#L1)
