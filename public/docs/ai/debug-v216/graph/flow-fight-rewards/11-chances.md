# Chances

Source: [Jondo.Unity.Server/Managers/MonsterCatalogue.cs:255](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterCatalogue.cs#L255) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 255–270.

2 incoming / 6 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.DatabaseManager.DropPercentForGrade(System.Text.Json.JsonElement, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5346) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5348)
- ← [Jondo.Unity.Server.Managers.MonsterTemplate.ReadDrops(System.Text.Json.JsonElement)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterCatalogue.cs#L234) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterCatalogue.cs#L250)

## Outgoing
- → [Jondo.Unity.Server.Managers.MonsterTemplate.Items(System.Text.Json.JsonElement, System.ReadOnlySpan&lt;byte&gt;)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterCatalogue.cs#L155) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterCatalogue.cs#L257)
- → [Jondo.Unity.Server.Managers.MonsterTemplate.Number(System.Text.Json.JsonElement, System.ReadOnlySpan&lt;byte&gt;, double)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterCatalogue.cs#L272) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterCatalogue.cs#L264)

[Route impact index](../flow-fight-rewards.md)
