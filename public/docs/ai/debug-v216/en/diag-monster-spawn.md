# Unexpected, missing or misplaced monsters

**diag-monster-spawn · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Purpose
A monster appears outside its area, in Astrub, indoors, or returns after a fight.

## Collect
- Exact client version and server commit; mapId, subAreaId, monster template ID, grade and MobId if available.
- Visible to everyone or only the quest owner? At restart, first map load or after a fight?
- Record active mods and seasonal events; inspect a read-only copy of world.db.

## Diagnostic / execution path
1. Check MapSubareas.MapId → SubAreaId and Subareas.Monsters. Inspect MapMobs (MembersJson). If the monster is already in the rows, examine DatabaseManager.EnsureMobsSeeded/PopulateMapMobs, MapMob.Read and MobSpawnManager.InitializeAndSpawnAll. Do not assume the wire profile selects world data.
2. If initial rows are correct but the monster appears on first load or after victory, trace GetMobsForMap → GenerateDynamicMobsForMap or RespawnOneGroup → GetSpawnableMonsterIds. It samples known map groups in the same subarea, excludes QuestSpawn/criterion groups and re-filters QuestOnly; compare the pool before and after the bug.
3. For a quest group check content/monsters/groups.json (authored placement applied at startup), then MonsterFlags.IsQuest, QuestOnly, SeenBy and Criterion; for event/rare/wanted monsters inspect DressForEvents and placement rules. Do not globally ban a legitimate monster.
4. If server members are correct but the client draws another monster, inspect MapInformationMessages, MapActorMessages.MonsterGroup and the wire profile instead of changing data.

## Source evidence
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1163](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1163) — EnsureMobsSeeded
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1314](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1314) — PopulateMapMobs
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1382](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1382) — MapSubareas
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1396](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1396) — INSERT INTO MapMobs
- [Jondo.Unity.Server/Managers/MapMob.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MapMob.cs#L20) — FROM MapMobs
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:427](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L427) — InitializeAndSpawnAll
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:331](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L331) — SeenBy
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1217](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1217) — QuestOnly
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1242](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1242) — LoadSubareaRosters
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1523](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1523) — GetMobsForMap
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:640](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L640) — AplicarLosEscritos
- [Jondo.Unity.World/Content/MobGroupContent.cs:141](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Content/MobGroupContent.cs#L141) — monsters/groups.json
- [content/monsters/groups.json:994](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/content/monsters/groups.json#L994) — Qa=2064
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1579](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1579) — DressForEvents
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1607](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1607) — GetSpawnableMonsterIds
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1773](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1773) — GenerateDynamicMobsForMap
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1835](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1835) — RespawnOneGroup
- [Jondo.Unity.Server/Managers/MonsterFlags.cs:50](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterFlags.cs#L50) — IsQuest
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:129](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L129) — GetMobsForMap
- [Jondo.Unity.Server/Network/MapActorMessages.cs:81](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapActorMessages.cs#L81) — MonsterGroup
- [docs/world.md:824](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/world.md#L824) — sub-area

## Data and persistence
`MapSubareas`, `Subareas`, `MapMobs`, `Monsters`
- `SELECT MapId, SubAreaId FROM MapSubareas WHERE MapId = :map_id;` (read-only query candidate; verify local schema)
- `SELECT Id, Monsters FROM Subareas WHERE Id = :subarea_id;` (read-only query candidate; verify local schema)
- `SELECT Id, MapId, MobId, CellId, MembersJson FROM MapMobs WHERE MapId = :map_id;` (read-only query candidate; verify local schema)

SQL V217: [MapSubareas](../../sql-v217/tables/mapsubareas.md) · [Subareas](../../sql-v217/tables/subareas.md) · [MapMobs](../../sql-v217/tables/mapmobs.md) · [Monsters](../../sql-v217/tables/monsters.md)


## Candidate tests (not executed)
- [Jondo.Unity.Tests/World/MonsterVetoTests.cs:169](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L169) — A_replenished_group_never_draws
- [Jondo.Unity.Tests/World/MonsterVetoTests.cs:142](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L142) — Astrub_sewers_load_and_replenish
- [Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs:12](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs#L12) — Only_a_subarea_without
- [Jondo.Unity.Tests/World/WildQuestMonsterTests.cs:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/WildQuestMonsterTests.cs#L27) — QuestOnly

## Limits / invariants
- Regression: compare member IDs before/after load and repeated respawns on affected and legitimate maps; preserve quest criteria and check two characters.
- Check a map with no valid roster: never substitute monsters from a different subarea.
MonsterVetoTests.A_replenished_group_never_draws_the_monsters_of_a_written_quest_group records Astrub quest 2064 time elementals and checks the authored group returns with criterion Qa=2064. This precedent is not evidence of the new bug’s cause.

## V215 graph: calls, callers and impacts
[V215 graph: calls, callers and impacts](../graph/diag-monster-spawn.md) · [JSON](../graph/diag-monster-spawn.json). 16 selected roots, 19/21 evidence positions mapped to a containing declaration. No runtime tests.

[Existing detailed guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/en/diag-monster-spawn.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/en/diag-monster-spawn.md).

## Verification contract
Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
