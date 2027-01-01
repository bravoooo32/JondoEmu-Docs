# AddFloorPassages

Source: [Jondo.Unity.Server/Managers/TeleportManager.cs:808](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TeleportManager.cs#L808) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 808–826.

1 incoming / 6 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Managers.TeleportManager.LoadFromDatabase()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TeleportManager.cs#L527) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TeleportManager.cs#L565)

## Outgoing
- → [Jondo.Unity.Server.Managers.TeleportManager.AddFloorPassages(System.Collections.Generic.Dictionary&lt;(long, int), Jondo.Unity.Server.Managers.InteractiveTeleport&gt;, System.Collections.Generic.IReadOnlyList&lt;Jondo.Unity.World.Content.FloorPassage&gt;, string, bool)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TeleportManager.cs#L828) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TeleportManager.cs#L812)
- → [Jondo.Unity.Launcher.Paths.ContentFile(string)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Core/Paths.cs#L489) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TeleportManager.cs#L811)
- → [Jondo.Unity.World.Content.FloorPassages.Load(string?, System.Action&lt;string&gt;?)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Content/FloorPassages.cs#L48) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/TeleportManager.cs#L812)

[Route impact index](../floor-passage.md)
