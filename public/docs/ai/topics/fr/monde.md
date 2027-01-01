# Monde, cartes et interactions

Repérer déplacements, transports, interactifs et donjons.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Carte et déplacements
Le guide world.md explique les données de cartes et les passages, les transports, les monstres et les limites observées. Les projets World et Server intègrent les données et le comportement de la simulation.

## Interactifs et donjons
InteractiveRegistry identifie les éléments et actions de carte. Transports intervient dans les modes de déplacement ; DungeonManager est un point de lecture pour les donjons. Les données d’édition sont conservées sous content/ ; Studio facilite leur modification.

## Enrichissement
Les fichiers du monde doivent être distingués entre données extraites du client, données persistantes et contenu écrit par le projet. Ne pas modifier des données de production pour tester un passage. Voir [données](donnees.md) et [Studio](studio.md).

## Pinned sources
- [docs/world.md:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/world.md#L23)
- [docs/interactives.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/interactives.md#L1)
- [Jondo.Unity.Server/Managers/InteractiveRegistry.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/InteractiveRegistry.cs#L1)
- [Jondo.Unity.Server/Managers/DungeonManager.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonManager.cs#L1)
- [docs/world-editor.md:54](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/world-editor.md#L54)
