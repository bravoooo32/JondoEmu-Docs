# AddItemsToInventory

Source: [Jondo.Unity.Server/Managers/DatabaseManager.cs:6426](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L6426) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 6426–6473.

2 incoming / 9 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Handlers.FightHandler.EntregarBotin(System.Collections.Generic.Dictionary&lt;int, int&gt;, out System.Collections.Generic.List&lt;Jondo.Unity.Server.PlayerItem&gt;, System.Collections.Generic.IReadOnlyList&lt;Jondo.Unity.Server.Managers.RandomLoot.Drop&gt;)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L16156) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L16212)
- ← [Jondo.Unity.Tests.Economy.ItemUidCollisionTests.A_new_stack_whose_uid_another_took_is_written_under_a_new_one()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ItemUidCollisionTests.cs#L34) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ItemUidCollisionTests.cs#L37) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.DatabaseManager.LoadInventory(long)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L3369) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L6432)
- → [Jondo.Unity.Server.DatabaseManager.SaveInventoryItem(long, Jondo.Unity.Server.PlayerItem)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L3450) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L6440)
- → [Jondo.Unity.Server.DatabaseManager.InsertNewCharacterItem(long, int, int, int, string?)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L3928) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L6448)

[Route impact index](../flow-fight-rewards.md)
