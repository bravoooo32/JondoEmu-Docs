# AddPieceToInventory

Source: [Jondo.Unity.Server/Managers/DatabaseManager.cs:6479](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L6479) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 6479–6484.

9 incoming / 7 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Handlers.FightHandler.EntregarBotin(System.Collections.Generic.Dictionary&lt;int, int&gt;, out System.Collections.Generic.List&lt;Jondo.Unity.Server.PlayerItem&gt;, System.Collections.Generic.IReadOnlyList&lt;Jondo.Unity.Server.Managers.RandomLoot.Drop&gt;)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L16156) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L16188)
- ← [Jondo.Unity.Tests.Economy.ItemUidCollisionTests.A_piece_whose_uid_another_took_is_written_under_a_new_one()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ItemUidCollisionTests.cs#L23) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ItemUidCollisionTests.cs#L26) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.World.CollectorPrismPresenceTests.Placement_spends_the_item_then_sends_own_actor_peers_and_feature_notice_with_own_failure_stopping_fanout(bool, bool)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/CollectorPrismPresenceTests.cs#L48) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/CollectorPrismPresenceTests.cs#L58) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.DatabaseManager.InsertNewCharacterItem(long, int, int, int, string?)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L3928) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L6481)
- → [Jondo.Unity.Server.PlayerItem.PlayerItem()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Sessions/GameState.cs#L78) · construct, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L6483)
- → [Jondo.Unity.Server.PlayerItem.Uid](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Sessions/GameState.cs#L80) · write, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L6483)

[Route impact index](../flow-fight-rewards.md)
