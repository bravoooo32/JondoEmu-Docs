# SaveItemPosition

Source: [Jondo.Unity.Server/Managers/DatabaseManager.cs:4173](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L4173) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 4173–4189.

16 incoming / 0 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Handlers.EquipmentHandler.ReturnToBagAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.Managers.Equipment.Item, long)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L42) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L52)
- ← [Jondo.Unity.Server.Handlers.EquipmentHandler.MoveItemAsync(Jondo.Unity.Server.Network.GameSession, long, int, bool)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L129) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L262)
- ← [Jondo.Unity.Tests.Combat.CastSequenceTests.A_weapon_blow_opens_and_closes_a_weapon_sequence_around_a_set_off_one()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/CastSequenceTests.cs#L43) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/CastSequenceTests.cs#L54) · test-project candidate (not executed)

## Outgoing
No retained sample.

[Route impact index](../flow-equipment.md)
