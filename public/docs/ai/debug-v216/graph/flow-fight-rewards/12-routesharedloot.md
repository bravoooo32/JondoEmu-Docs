# RouteSharedLoot

Source: [Jondo.Unity.Server/Handlers/FightRewards.cs:296](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L296) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 296–318.

5 incoming / 4 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Handlers.FightHandler.PlanRewards(Jondo.Unity.World.Fights.FightInstance)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L141) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L268)
- ← [Jondo.Unity.Tests.World.HeroesTests.The_group_panels_switches_pass_a_heros_turns_and_send_the_items_to_one()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Heroes.Server/Tests/HeroesTests.cs#L345) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Heroes.Server/Tests/HeroesTests.cs#L368) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.World.HeroesTests.A_recipient_takes_the_heroes_set_items_and_resources_and_a_quest_item_stays()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Heroes.Server/Tests/HeroesTests.cs#L406) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/ModSources/Heroes.Server/Tests/HeroesTests.cs#L447) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.Handlers.FightHandler.StaysWithWinner(int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L332) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L309)
- → [Jondo.Unity.ServerMods.IFightParticipantPolicy.SelectLootRecipients(System.Collections.Generic.IReadOnlyList&lt;long&gt;)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Contract/FightParticipantPolicy.cs#L22) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L298)
- → [Jondo.Unity.Server.Handlers.FightHandler.Reward.Perfect](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L56) · write, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L315)

[Route impact index](../flow-fight-rewards.md)
