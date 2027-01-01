# Unexpected, missing or misplaced monsters

A monster appears outside its area, in Astrub, indoors, or returns after a fight.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Evidence to collect
- Exact client version and server commit; mapId, subAreaId, monster template ID, grade and MobId if available.
- Visible to everyone or only the quest owner? At restart, first map load or after a fight?
- Record active mods and seasonal events; inspect a read-only copy of world.db.
## Diagnostic tree — check in this order
1. Check MapSubareas.MapId → SubAreaId and Subareas.Monsters. Inspect MapMobs (MembersJson). If the monster is already in the rows, examine DatabaseManager.EnsureMobsSeeded/PopulateMapMobs, MapMob.Read and MobSpawnManager.InitializeAndSpawnAll. Do not assume the wire profile selects world data.
2. If initial rows are correct but the monster appears on first load or after victory, trace GetMobsForMap → GenerateDynamicMobsForMap or RespawnOneGroup → GetSpawnableMonsterIds. It samples known map groups in the same subarea, excludes QuestSpawn/criterion groups and re-filters QuestOnly; compare the pool before and after the bug.
3. For a quest group check content/monsters/groups.json (authored placement applied at startup), then MonsterFlags.IsQuest, QuestOnly, SeenBy and Criterion; for event/rare/wanted monsters inspect DressForEvents and placement rules. Do not globally ban a legitimate monster.
4. If server members are correct but the client draws another monster, inspect MapInformationMessages, MapActorMessages.MonsterGroup and the wire profile instead of changing data.
## Validation and invariants
- Regression: compare member IDs before/after load and repeated respawns on affected and legitimate maps; preserve quest criteria and check two characters.
- Check a map with no valid roster: never substitute monsters from a different subarea.
## Documented precedent
MonsterVetoTests.A_replenished_group_never_draws_the_monsters_of_a_written_quest_group records Astrub quest 2064 time elementals and checks the authored group returns with criterion Qa=2064. This precedent is not evidence of the new bug’s cause.
## AI retrieval tools
```bash
python impact.py GetSpawnableMonsterIds --depth 2
python impact.py RespawnOneGroup --depth 2
python impact.py QuestOnly --depth 2
python impact.py SeenBy --depth 2
python impact.py EnsureMobsSeeded --depth 2
python impact.py PopulateMapMobs --depth 2
python impact.py MapSubareas --kind table
python impact.py Subareas --kind table
python impact.py MapMobs --kind table
python impact.py Monsters --kind table
```
## Read-only queries on a copy of world.db
```sql
SELECT MapId, SubAreaId FROM MapSubareas WHERE MapId = :map_id;
SELECT Id, Monsters FROM Subareas WHERE Id = :subarea_id;
SELECT Id, MapId, MobId, CellId, MembersJson FROM MapMobs WHERE MapId = :map_id;
```
## Candidate tests, not run here
- `MonsterVetoTests` — `Jondo.Unity.Tests/World/MonsterVetoTests.cs:169`
- `MonsterVetoTests` — `Jondo.Unity.Tests/World/MonsterVetoTests.cs:142`
- `SubareaGroupSeedTests` — `Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs:12`
- `WildQuestMonsterTests` — `Jondo.Unity.Tests/World/WildQuestMonsterTests.cs:27`
```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~MonsterVetoTests|FullyQualifiedName~SubareaGroupSeedTests|FullyQualifiedName~WildQuestMonsterTests"
```
## Related guides
- [World, maps and interactions](monde.md)
- [Debug movement and interactions](debug-world.md)
- [SQL access and data impact](database-access.md)
- [JSON data catalogue](data-catalog.md)
- [Debug a network request](debug-protocol.md)

## Pinned sources
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1163](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1163)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1314](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1314)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1382](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1382)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1396](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1396)
- [Jondo.Unity.Server/Managers/MapMob.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MapMob.cs#L20)
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:427](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L427)
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:331](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L331)
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1217](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1217)
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1242](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1242)
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1523](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1523)
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:640](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L640)
- [Jondo.Unity.World/Content/MobGroupContent.cs:141](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.World/Content/MobGroupContent.cs#L141)
- [content/monsters/groups.json:994](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/content/monsters/groups.json#L994)
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1579](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1579)
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1607](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1607)
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1773](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1773)
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1835](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1835)
- [Jondo.Unity.Server/Managers/MonsterFlags.cs:50](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterFlags.cs#L50)
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:129](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L129)
- [Jondo.Unity.Server/Network/MapActorMessages.cs:81](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapActorMessages.cs#L81)
- [docs/world.md:824](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/world.md#L824)
- [Jondo.Unity.Tests/World/MonsterVetoTests.cs:169](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L169)
- [Jondo.Unity.Tests/World/MonsterVetoTests.cs:142](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L142)
- [Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs:12](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs#L12)
- [Jondo.Unity.Tests/World/WildQuestMonsterTests.cs:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/WildQuestMonsterTests.cs#L27)
