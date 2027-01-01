# Combat loot and rewards

From victory and grade to roll, allocation and inventory.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

Static review of the pinned commit, not a runtime trace. References and aliases are checked in source; never mix profiles.

## Execution chain

### 1. Fight settlement
EndFightAsync claims settlement once (TryClaimSettlement), then PlanRewards creates a FightId plan. Separate collector/prism, Kolizeum, ReparteBotin and dream souvenir cases. Excludes summons, illusions, deserters and non-winners except finished dream; PayingMonsters selects eligible group members.
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14760](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14760) — `private static async Task EndFightAsync(FightInstance fight)`
- [Jondo.Unity.Server/Handlers/FightRewards.cs:141](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L141) — `internal static void PlanRewards`
- [Jondo.Unity.Server/Handlers/FightRewards.cs:122](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L122) — `internal static IEnumerable<Fighter> PayingMonsters`
### 2. Rates and prospecting
PlanRewards pushes recipient SessionContext before RollLoot. ProspectingOf combines chance, equipment and alterations; DropMultiplier clamps 1–2.5. GetMonsterDrops reads catalogue and zero-based grade (3.6 individual keys; 3.8 array or old keys; out-of-range uses last). GroupPreview is separate. MonsterCatalogue reads MonsterTemplates.Data; the actual path uses row.Percent and MonsterTemplate.Chances (DropPercentForGrade is a helper for the same rule).
- [Jondo.Unity.Server/Handlers/FightRewards.cs:91](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L91) — `internal static int ProspectingOf`
- [Jondo.Unity.Server/Handlers/FightRewards.cs:112](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L112) — `internal static double DropMultiplier`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15874](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15874) — `private static Dictionary<int, int> RollLoot`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5318](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5318) — `public static List<MonsterDrop> GetMonsterDrops`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5346](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5346) — `internal static double DropPercentForGrade`
- [Jondo.Unity.Server/Managers/MonsterCatalogue.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterCatalogue.cs#L63) — `SELECT Id, NameId, Look, Data FROM MonsterTemplates`
- [Jondo.Unity.Server/Managers/MonsterCatalogue.cs:231](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterCatalogue.cs#L231) — `internal double Percent(int grade)`
- [Jondo.Unity.Server/Managers/MonsterCatalogue.cs:255](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterCatalogue.cs#L255) — `internal static ImmutableArray<double> Chances`
### 3. Drop roll
For eligible rows, SeLoLleva checks inventory plus already rolled loot. Standard drops: prospecting and anomaly unless NoProspecting, mercenary where applicable, challenge, Almanax, DropBonusPercent; successful roll adds one. GlobalDrops uses a separate path without that prospecting multiplier; Jondo coins, fragments, quests and random loot have own rules. Dreams use DreamLootOf.
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15965](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15965) — `if (!SeLoLleva(fight, drop.ReceiverCriterion, Held, monster.MonsterId)) continue;`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15969](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15969) — `double chance = drop.NoProspecting ? drop.PercentDrop`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15990](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15990) — `DatabaseManager.GetMonsterGlobalDrops`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:16019](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L16019) — `Managers.QuestFightDrops.All`
### 4. Allocation and XP
The plan calculates XP separately (levels, wisdom, bonuses, limit) and kamas (prospecting share). RouteSharedLoot lets participant policy choose recipients, keeping winner-bound or Own items. Same plan for screen and delivery.
- [Jondo.Unity.Server/Handlers/FightRewards.cs:182](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L182) — `int extra = ChallengeWatcher.EndBonus`
- [Jondo.Unity.Server/Handlers/FightRewards.cs:257](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L257) — `xp = ExperienceLimit.ApplyFor`
- [Jondo.Unity.Server/Handlers/FightRewards.cs:296](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L296) — `internal static void RouteSharedLoot`
### 5. Persistence
TerminarParaUnoAsync reads RewardOf; EntregarBotin separates pending slot bonuses, effect-bearing pieces and stackable resources. AddPieceToInventory / AddItemsToInventory write CharacterItems, then reload from LoadInventory. RollFightLoot fallback without plan if rules permit. Victory quest hooks happen after loot to preserve its criteria.
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14891](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14891) — `private static async Task TerminarParaUnoAsync`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15001](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15001) — `EntregarBotin(Managers.GuildRaidManager.ForTheBag(GameState.CharacterId, loot), out caidos, suyo.Perfect)`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:16156](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L16156) — `private static void EntregarBotin`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:6426](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L6426) — `public static List<PlayerItem> AddItemsToInventory`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:6479](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L6479) — `public static PlayerItem AddPieceToInventory`
### 6. Outbound events
Save character when rewarded. FightEndEvent carries results; previous UIDs receive ObjectQuantityEvent with total, new ones ObjectAddedEvent. Do not treat victory screen as proof writes succeeded.
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15082](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15082) — `if (xpGained > 0 || kamas > 0 || loot.Count > 0) DatabaseManager.SaveCurrentCharacter()`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15116](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15116) — `await session.SendAsync(new Game.FightEndEvent`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15140](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15140) — `if (yaLasTenia.Contains(pieza.Uid))`
## Data and storage
- `MonsterCatalogue`, `content/quests/fight_drops.json`, `content/fights/level_drops.json`, `ServerSettings.Current.DropBonusPercent`
- `MonsterTemplates`, `CharacterItems`, `Characters`
## Messages and profiles
| Message | 3.6.10.10 | 3.8.1.2 | 3.8.2.5 |
| --- | --- | --- | --- |
| `FightEndEvent` | [jyg](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L2616) | [jxa](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L2665) | [jyd](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L2620) |
| `ObjectQuantityEvent` | [ivj](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1240) | [ivs](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1289) | [iuv](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1244) |
| `ObjectAddedEvent` | [iua](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1056) | [iwn](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1160) | [iuu](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1115) |
| `CharacterExperienceGainEvent` | [kuf](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L7550) | [kuz](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L7226) | [kwh](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L7364) |
## Tests to inspect (not run in V5)
- [Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs#L42) — `The_array_gives_each_grade_its_own_value_the_sixth_included`
- [Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ProspectingLootTests.cs#L34) — `Prospecting_belongs_to_the_player_who_rolls_the_loot`
- [Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ProspectingLootTests.cs#L59) — `It_only_grows_and_never_passes_the_cap`
## Regression risks
Check real roll vs preview, criteria, multi-character routing and persistence. Do not turn chance bonuses into quantity; avoid duplicate settlement.
## Limits
Special branches not exhaustive (raid, Kolizeum, dreams, seasons); rate shape difference is supported by code/tests, not executed client tests.
## Further reading
- [diag-loot](diag-loot.md)
- [change-loot](change-loot.md)
- [change-xp](change-xp.md)
- [Equipping an item and syncing inventory](flow-equipment.md)
- [Quest progress and validation](flow-quest-progress.md)

## Pinned sources
