# IsQuest

Source: [Jondo.Unity.Server/Managers/MonsterFlags.cs:50](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterFlags.cs#L50) · commit 41ae9815d52d44d9ccd346810010acb5da96aea5. Declaration span 50–54.

5 incoming / 1 outgoing retained occurrences (call, construct, override, implements, write, read-write, by-ref). Samples are bounded; not an exhaustive call graph or executed tests.

## Incoming
- ← [Jondo.Unity.Server.Managers.MobSpawnManager.QuestOnly(long, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1217) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1218)
- ← [Jondo.Unity.Tests.World.WildQuestMonsterTests.A_quest_monster_does_not_stand_in_a_wild_group(long, int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/WildQuestMonsterTests.cs#L24) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/WildQuestMonsterTests.cs#L26) · test-project candidate (not executed)
- ← [Jondo.Unity.Tests.World.WildQuestMonsterTests.The_mine_s_own_monsters_stay()](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/WildQuestMonsterTests.cs#L31) · call, assembly-joined; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/WildQuestMonsterTests.cs#L34) · test-project candidate (not executed)

## Outgoing
- → [Jondo.Unity.Server.Managers.MonsterFlags.Of(int)](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterFlags.cs#L57) · call, source; [site](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterFlags.cs#L52)

[Route impact index](../diag-monster-spawn.md)
