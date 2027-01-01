# MoveItemAsync

Source: [Jondo.Unity.Server/Handlers/EquipmentHandler.cs:129](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L129) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 129–343.

15 incoming / 55 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Tests.Economy.EquipOneOfAStackTests.Returning_to_the_bag_joins_only_a_stackable_item_with_identical_effects(bool, int, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L32) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L49) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.Economy.EquipOneOfAStackTests.Replacing_with_an_identical_consumable_does_not_merge_into_the_item_being_equipped(int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L90) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L105) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.Economy.EquipOneOfAStackTests.Replacing_a_consumable_returns_the_previous_item_to_the_bag(int, int, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L191) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/EquipOneOfAStackTests.cs#L212) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.Network.SessionContext.Push(Jondo.Unity.Server.Network.GameSession)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameSession.cs#L256) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L131)
- → [Jondo.Unity.Server.Managers.CombatExperience.BonusPercent(Jondo.Unity.Server.SessionState)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CombatExperience.cs#L102) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L133)
- → [Jondo.Unity.Server.Managers.BoundItems.Refuses(Jondo.Unity.Server.Network.GameSession, long, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/BoundItems.cs#L43) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L136)

[Route impact index](../equipment.md)
