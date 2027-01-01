# DispatchTypedAsync

Source: [Jondo.Unity.Server/Network/GameNodeProxy.cs:565](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L565) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 565–1060.

24 incoming / 250 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Tests.ArtisanDirectoryTests.Reader_gets_list_and_live_updates_for_the_selected_job(int, Jondo.Unity.Protocol.Game.Gender)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ArtisanDirectoryTests.cs#L15) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/ArtisanDirectoryTests.cs#L38) · test-project candidate (not executed)
- ← [Jondo.Unity.Server.Tests.FriendListTests.Typed_community_dispatch_uses_explicit_owner_codec_without_echoing_the_scalar()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/FriendListTests.cs#L126) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/FriendListTests.cs#L135) · test-project candidate (not executed)
- ← [Jondo.Unity.Server.Tests.MovementDispatchTests.Requests_before_world_entry_are_decoded_but_not_claimed_or_answered(int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MovementDispatchTests.cs#L109) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MovementDispatchTests.cs#L123) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.Handlers.EquipmentHandler.MoveAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Protocol.Game.ObjectSetPositionRequest)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/EquipmentHandler.cs#L93) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L657)
- → [Jondo.Unity.Server.Managers.EpicMode.Refuses(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Protocol.Game.GameRequest)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EpicMode.cs#L162) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L569)
- → [Jondo.Unity.Server.Network.WorkshopDispatch.TryHandleAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Protocol.Game.GameRequest, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/WorkshopDispatch.cs#L9) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L570)

[Route impact index](../flow-equipment.md)
