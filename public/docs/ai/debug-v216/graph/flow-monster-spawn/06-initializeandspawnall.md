# InitializeAndSpawnAll

Source: [Jondo.Unity.Server/Managers/MobSpawnManager.cs:427](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L427) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 427–704.

2 incoming / 64 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Program.StartServicesAndWaitAsync()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Program.cs#L125) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Program.cs#L164)
- ← [Jondo.Unity.Server.Managers.MobSpawnManager.InitializeAndSpawnAll()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L424) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L425)

## Outgoing
- → [Jondo.Unity.Server.Managers.MapMob.Read(Microsoft.Data.Sqlite.SqliteConnection)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MapMob.cs#L16) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L521)
- → [Jondo.Unity.Server.StartupTimings.Begin(string)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Diagnostics/StartupTimings.cs#L13) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L429)
- → [Jondo.Unity.Server.StartupTimings.Mark(string, long?)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Diagnostics/StartupTimings.cs#L28) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L440)

[Route impact index](../flow-monster-spawn.md)
