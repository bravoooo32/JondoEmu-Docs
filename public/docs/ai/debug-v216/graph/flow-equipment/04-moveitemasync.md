# MoveItemAsync

Source: [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:129](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L129) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 129–343.

15 incoming / 55 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Handlers.EquipmentHandler.MoveAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Protocol.Game.ObjectSetPositionRequest)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L93) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L121)
- ← [Jondo.Unity.Tests.Economy.EquipOneOfAStackTests.Returning_to_the_bag_joins_only_a_stackable_item_with_identical_effects(bool, int, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L32) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L49) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.Economy.EquipOneOfAStackTests.Replacing_with_an_identical_consumable_does_not_merge_into_the_item_being_equipped(int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L90) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L105) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.Handlers.EquipmentHandler.MovedAsync(Jondo.Unity.Server.Network.GameSession, long, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L39) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L139)
- → [Jondo.Unity.Server.Handlers.EquipmentHandler.ReturnToBagAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.Managers.Equipment.Item, long)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L42) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L239)
- → [Jondo.Unity.Server.DatabaseManager.SaveItemPosition(long, int, long, string?)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L4173) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L262)

[Route impact index](../flow-equipment.md)
