# SendAsync

Source: [Jondo.Unity.Server/Network/MapInformationMessages.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L31) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 31–43.

5 incoming / 7 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Tests.MapInformationMessagesTests.Direct_map_delivery_uses_owner_codec_detached_collections_and_selected_empty_specific_state()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationMessagesTests.cs#L149) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapInformationMessagesTests.cs#L165) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.World.OpenWorldMapActorsTests.An_open_world_client_gets_its_character_with_the_map_and_the_rest_a_few_at_a_time()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/OpenWorldMapActorsTests.cs#L88) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/OpenWorldMapActorsTests.cs#L96) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.World.OpenWorldMapActorsTests.A_client_that_draws_only_its_own_map_gets_every_actor_with_it()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/OpenWorldMapActorsTests.cs#L114) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/OpenWorldMapActorsTests.cs#L118) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.Network.MapInformationMessages.Snapshot(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.DbCharacter)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L92) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L33)
- → [Jondo.Unity.Server.Network.MapInformationMessages.ShowTheRestAsync(Jondo.Unity.Server.Network.GameSession, Jondo.Unity.Server.DbCharacter, long, int, System.Collections.Generic.HashSet&lt;long&gt;)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L59) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L42)
- → [Jondo.Unity.Server.Network.OpenWorldView.DrawsNeighbours(Jondo.Unity.Server.Network.GameSession)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/OpenWorldView.cs#L43) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L34)

[Route impact index](../flow-map-information.md)
