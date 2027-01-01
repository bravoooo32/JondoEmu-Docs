# World, maps and interactions

Locate movement, transport, interactives and dungeons.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Maps and movement
world.md explains map data, passages, transport, monsters and observed limitations. World and Server contain data and simulation code.

## Interactives and dungeons
InteractiveRegistry identifies map elements and actions. Transports handles travel-related logic; DungeonManager is a starting point for dungeon code. Edited world content lives under content/, with Studio as an editing tool.

## Extending the world
Distinguish client-derived data, persistent data and authored content. Never modify production data to test a passage. See [data](donnees.md) and [Studio](studio.md).

## Pinned sources
- [docs/world.md:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/world.md#L23)
- [docs/interactives.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/interactives.md#L1)
- [Jondo.Unity.Server/Managers/InteractiveRegistry.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/InteractiveRegistry.cs#L1)
- [Jondo.Unity.Server/Managers/DungeonManager.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonManager.cs#L1)
- [docs/world-editor.md:54](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/world-editor.md#L54)
