# Personajes, objetos y progresión

Inventario, equipo, estadísticas y persistencia.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Personaje e inventario
DatabaseManager crea Characters y CharacterItems en la base del mundo. Los cambios de un personaje activo deben respetar el contexto de sesión; el almacenamiento y la notificación al cliente son aspectos distintos.

## Puntos de entrada
Equipment, ItemGains y CharacterStatistics orientan el estudio de equipo, ganancias de objetos y estadísticas. Compruebe las reglas concretas en datos, código y pruebas, no únicamente en nombres de archivos.

## Administración
Los comandos de objetos verifican roles. La sintaxis de .item, .itemset y .receta se encuentra en [comandos de administración](commandes.md).

## Pinned sources
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:100](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L100)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:304](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L304)
- [Jondo.Unity.Server/Managers/Equipment.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Equipment.cs#L1)
- [docs/character-statistics.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/character-statistics.md#L1)
- [docs/item-commands.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/item-commands.md#L1)
