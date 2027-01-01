# Monster generation and replenishment

From subarea data to visible groups and replacement after victory.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

Static review of the pinned commit, not a runtime trace. References and aliases are checked in source; never mix profiles.

## Execution chain

### 1. Startup
At startup DatabaseManager.EnsureMobsSeeded checks MapMobs. Existing groups trigger filling only roster-bearing subareas with no group row. Otherwise, when Monsters is empty, the three JSON files are imported from Paths.DataDir (dofus3_data fallback). Import exceptions roll back and are logged.
- [Jondo.Unity.Server/Program.cs:164](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Program.cs#L164) — `Managers.MobSpawnManager.InitializeAndSpawnAll(cells)`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:709](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L709) — `EnsureMobsSeeded(worldConnection, cells)`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1163](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1163) — `private static void EnsureMobsSeeded`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1297](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1297) — `private static HashSet<int> SubareasWithoutGroups`
### 2. SQL seeding
PopulateMapMobs joins MapSubareas to Subareas.Monsters in memory, loads Monsters grades, excludes non-roaming candidates and bosses outside their dungeon; draws 2–4 groups of 1–8 members, an inner walkable cell and a zero-based grade. Inserts MapMobs transactionally with negative IDs. An empty roster yields no group.
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1314](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1314) — `private static void PopulateMapMobs`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1410](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1410) — `MobSpawnManager.RoamingRoster(allowedMonsters, monsters)`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1396](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1396) — `INSERT INTO MapMobs (MapId, MobId, CellId, MembersJson)`
### 3. Load and filter
InitializeAndSpawnAll initializes cells before seeding, loads templates, flags and rosters, reads MapMob.Read. Excludes vetoed maps, quest-only members, stray bosses and empty groups; applies rare, wanted, Incarnam and adventure rules. Composes dungeon rooms, applies authored groups, saves _asLoaded, clears _bySubArea and reserves IDs.
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:427](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L427) — `internal static void InitializeAndSpawnAll`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:521](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L521) — `var definitions = MapMob.Read(connection)`
- [Jondo.Unity.Server/Managers/MapMob.cs:16](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MapMob.cs#L16) — `internal static List<MapMob> Read`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:636](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L636) — `ComposeDungeonRooms();`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:640](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L640) — `AplicarLosEscritos(LoadWritten(WrittenFile), running: false)`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:646](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L646) — `_asLoaded = _mapMobs.ToDictionary`
### 4. On-demand generation
GetMobsForMap serves cached groups under lock and preserves intentionally cleared maps. Otherwise GenerateDynamicMobsForMap excludes vetoes and haven bags, composes dungeon rooms separately, then obtains the pool from groups on maps in the same subarea. QuestSpawn and Criterion are excluded and QuestOnly re-filters the cache; Osatopia/Incarnam habitat exception. BuildRandomGroup rejects empty pools/cells and occupied cells.
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1523](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1523) — `public static List<MobGroup> GetMobsForMap`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1773](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1773) — `private static List<MobGroup> GenerateDynamicMobsForMap`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1607](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1607) — `private static List<int> GetSpawnableMonsterIds`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1649](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1649) — `private static MobGroup? BuildRandomGroup`
### 5. Group visibility
LiveSource.Actors requests groups on session.MapId; only non-empty, non-fighting, viewer-visible (SeenBy) groups become MonsterGroup actors. First member is leader; modular alternatives and grades are encoded. Snapshot builds MapComplementaryInformationEvent; neighbour mode completes with GameRolePlayShowActorsEvent batches.
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:129](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L129) — `foreach (var group in MobSpawnManager.GetMobsForMap`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:331](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L331) — `public static bool SeenBy(GameSession session`
- [Jondo.Unity.Server/Network/MapActorMessages.cs:84](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapActorMessages.cs#L84) — `internal static ActorPositionInformation MonsterGroup(MobSpawnManager.MobGroup group, bool hardcore)`
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:92](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L92) — `internal MapComplementaryInformationEvent Snapshot`
### 6. Replenishment
A victory removes its group only if FightRules and SettlesTheGroup allow it. Clear-map quests temporarily leave the map empty; dream, raid, retreat and gates can prevent respawn. Prefer RestoreWritten, then RecomposeDungeonRoom or RespawnOneGroup using the same pool and free cells. Replacement may be null.
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15206](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15206) — `if (won && fight.Reglas.BorraElGrupoAlGanar && SettlesTheGroup(fight))`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1876](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1876) — `public static MobGroup? RestoreWritten`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1835](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1835) — `public static MobGroup? RespawnOneGroup`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15235](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15235) — `MobSpawnManager.RecomposeDungeonRoom(fight.RoleplayMapId)`
## Data and storage
- `Paths.DataDir/monsters.json`, `Paths.DataDir/subareas.json`, `Paths.DataDir/maps_information.json`, `content/monsters/groups.json`
- `Monsters`, `Subareas`, `MapSubareas`, `MapMobs`
## Messages and profiles
| Message | 3.6.10.10 | 3.8.1.2 | 3.8.2.5 |
| --- | --- | --- | --- |
| `MapInformationRequest` | [jrh](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1471) | [jro](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1520) | [jsq](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1475) |
| `MapComplementaryInformationEvent` | [jss](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1623) | [jti](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1672) | [jrj](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1627) |
| `GameRolePlayShowActorsEvent` | [jsn](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1603) | [jst](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1652) | [jsh](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1607) |
## Tests to inspect (not run in V5)
- [Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs:12](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs#L12) — `Only_a_subarea_without_a_single_group_is_given_some`
- [Jondo.Unity.Tests/World/MonsterVetoTests.cs:169](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L169) — `A_replenished_group_never_draws_the_monsters_of_a_written_quest_group`
- [Jondo.Unity.Tests/World/MonsterVetoTests.cs:312](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L312) — `A_vetoed_map_stays_empty_however_many_times_it_is_asked`
- [Jondo.Unity.Tests/World/MonsterVetoTests.cs:435](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L435) — `The_seeded_groups_stand_on_walkable_cells`
## Regression risks
Never widen pool to another subarea; test valid/vetoed maps, quest group and multi-player victory. A seed change does not automatically repair persisted data.
## Limits
Specialized rules (all events, raids, dungeons) not exhaustively traced; local client data and live traffic untested.
## Further reading
- [diag-monster-spawn](diag-monster-spawn.md)
- [Map loading and visibility](flow-map-information.md)
- [Combat loot and rewards](flow-fight-rewards.md)

## Pinned sources
