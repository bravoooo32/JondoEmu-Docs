# Find

Source: [Jondo.Unity.Server/Managers/Npcs.cs:638](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L638) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 638–644.

5 incoming / 2 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Tests.Economy.BankVisitTests.A_visit_to_the_Bontarian_banker_is_the_capture_s_traffic()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/BankTests.cs#L740) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/BankTests.cs#L749) · test-project candidate (not executed)
- ← [Jondo.Unity.Server.Handlers.NpcBarterHandler.ReadyAsync(Jondo.Unity.Server.Network.GameSession, bool)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/NpcBarterHandler.cs#L188) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/NpcBarterHandler.cs#L198)
- ← [Jondo.Unity.Server.Handlers.NpcHandler.InteractAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Protocol.Game.NpcGenericActionRequest)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/NpcHandler.cs#L97) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/NpcHandler.cs#L126)

## Outgoing
- → [Jondo.Unity.Server.Managers.Npcs.VisibleNow(Jondo.Unity.Server.Managers.Npcs.Spawn)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L71) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L643)
- → [Jondo.Unity.Server.Managers.AlmanaxTemple.KeepSaint(long)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/AlmanaxTemple.cs#L224) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L640)

[Route impact index](../diag-npc-visibility.md)
