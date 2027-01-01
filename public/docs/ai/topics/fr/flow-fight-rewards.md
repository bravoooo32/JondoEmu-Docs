# Butin et récompenses de combat

De la victoire et du grade au tirage, à l’attribution et à l’inventaire.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

Revue statique du commit épinglé, pas une trace runtime. Les références et alias sont vérifiés dans la source; ne pas mélanger les profils.

## Chaîne d’exécution

### 1. Règlement du combat
EndFightAsync réclame le règlement une fois (TryClaimSettlement), puis PlanRewards construit un plan par FightId. Cas distincts collecteur/prisme, Kolizéum, règle ReparteBotin et rêve souvenir. Élimine invocations, illusions, abandons, non-vainqueurs sauf rêve terminé; PayingMonsters sélectionne membres de groupe admissibles.
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14760](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14760) — `private static async Task EndFightAsync(FightInstance fight)`
- [Jondo.Unity.Server/Handlers/FightRewards.cs:141](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L141) — `internal static void PlanRewards`
- [Jondo.Unity.Server/Handlers/FightRewards.cs:122](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L122) — `internal static IEnumerable<Fighter> PayingMonsters`
### 2. Taux et prospection
PlanRewards pousse le SessionContext du bénéficiaire avant RollLoot. ProspectingOf combine chance, équipement, altérations; DropMultiplier borne entre 1 et 2,5. GetMonsterDrops lit le catalogue et le grade de base 0 (3.6 clés individuelles; 3.8 tableau ou anciennes clés; indice au-delà réutilise dernier). Le taux aperçu GroupPreview est distinct. MonsterCatalogue lit MonsterTemplates.Data; le chemin réel utilise row.Percent et MonsterTemplate.Chances (DropPercentForGrade est un helper de la même règle).
- [Jondo.Unity.Server/Handlers/FightRewards.cs:91](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L91) — `internal static int ProspectingOf`
- [Jondo.Unity.Server/Handlers/FightRewards.cs:112](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L112) — `internal static double DropMultiplier`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15874](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15874) — `private static Dictionary<int, int> RollLoot`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5318](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5318) — `public static List<MonsterDrop> GetMonsterDrops`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5346](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5346) — `internal static double DropPercentForGrade`
- [Jondo.Unity.Server/Managers/MonsterCatalogue.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterCatalogue.cs#L63) — `SELECT Id, NameId, Look, Data FROM MonsterTemplates`
- [Jondo.Unity.Server/Managers/MonsterCatalogue.cs:231](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterCatalogue.cs#L231) — `internal double Percent(int grade)`
- [Jondo.Unity.Server/Managers/MonsterCatalogue.cs:255](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterCatalogue.cs#L255) — `internal static ImmutableArray<double> Chances`
### 3. Calcul du tirage
Pour chaque ligne admissible, critère SeLoLleva évalué avec inventaire + butin déjà tiré. Sur le drop standard, prospection et anomalie sauf NoProspecting, mercenaire si applicable, défi, Almanax, DropBonusPercent; un tirage réussi ajoute une unité. GlobalDrops suit un chemin distinct sans ce multiplicateur de prospection; monnaies Jondo, fragments, quêtes et loot aléatoire ont leurs propres règles. Le rêve a DreamLootOf.
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15965](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15965) — `if (!SeLoLleva(fight, drop.ReceiverCriterion, Held, monster.MonsterId)) continue;`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15969](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15969) — `double chance = drop.NoProspecting ? drop.PercentDrop`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15990](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15990) — `DatabaseManager.GetMonsterGlobalDrops`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:16019](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L16019) — `Managers.QuestFightDrops.All`
### 4. Attribution et XP
Le plan calcule séparément XP (niveaux, sagesse, bonus, limite) et kamas (part de prospection). RouteSharedLoot permet à la politique participants de désigner un receveur mais conserve les objets liés au gagnant ou comptés Own. Même plan pour écran et livraison.
- [Jondo.Unity.Server/Handlers/FightRewards.cs:182](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L182) — `int extra = ChallengeWatcher.EndBonus`
- [Jondo.Unity.Server/Handlers/FightRewards.cs:257](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L257) — `xp = ExperienceLimit.ApplyFor`
- [Jondo.Unity.Server/Handlers/FightRewards.cs:296](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L296) — `internal static void RouteSharedLoot`
### 5. Persistance
TerminarParaUnoAsync récupère RewardOf; EntregarBotin sépare bonus à placer au retour, pièces avec effets et ressources empilables. Écriture AddPieceToInventory / AddItemsToInventory dans CharacterItems, puis réhydratation depuis LoadInventory. Fallback RollFightLoot si pas de plan et règles le permettent. Les hooks quête de victoire viennent après le butin pour préserver ses critères.
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14891](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14891) — `private static async Task TerminarParaUnoAsync`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15001](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15001) — `EntregarBotin(Managers.GuildRaidManager.ForTheBag(GameState.CharacterId, loot), out caidos, suyo.Perfect)`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:16156](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L16156) — `private static void EntregarBotin`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:6426](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L6426) — `public static List<PlayerItem> AddItemsToInventory`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:6479](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L6479) — `public static PlayerItem AddPieceToInventory`
### 6. Événements sortants
Sauvegarde personnage si gain. FightEndEvent porte les résultats; les UID déjà présents reçoivent ObjectQuantityEvent avec total, les nouveaux ObjectAddedEvent. Ne pas traiter écran de victoire comme preuve que les écritures ont réussi.
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15082](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15082) — `if (xpGained > 0 || kamas > 0 || loot.Count > 0) DatabaseManager.SaveCurrentCharacter()`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15116](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15116) — `await session.SendAsync(new Game.FightEndEvent`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15140](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15140) — `if (yaLasTenia.Contains(pieza.Uid))`
## Données et stockage
- `MonsterCatalogue`, `content/quests/fight_drops.json`, `content/fights/level_drops.json`, `ServerSettings.Current.DropBonusPercent`
- `MonsterTemplates`, `CharacterItems`, `Characters`
## Messages et profils
| Message | 3.6.10.10 | 3.8.1.2 | 3.8.2.5 |
| --- | --- | --- | --- |
| `FightEndEvent` | [jyg](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L2616) | [jxa](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L2665) | [jyd](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L2620) |
| `ObjectQuantityEvent` | [ivj](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1240) | [ivs](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1289) | [iuv](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1244) |
| `ObjectAddedEvent` | [iua](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1056) | [iwn](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1160) | [iuu](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1115) |
| `CharacterExperienceGainEvent` | [kuf](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L7550) | [kuz](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L7226) | [kwh](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L7364) |
## Tests à lire (non exécutés en V5)
- [Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs#L42) — `The_array_gives_each_grade_its_own_value_the_sixth_included`
- [Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ProspectingLootTests.cs#L34) — `Prospecting_belongs_to_the_player_who_rolls_the_loot`
- [Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ProspectingLootTests.cs#L59) — `It_only_grows_and_never_passes_the_cap`
## Risques de régression
Vérifier taux réel vs aperçu, critères, attribution multi-personnages et persistance. Ne pas convertir un bonus de chance en quantité; éviter les doubles règlements.
## Limites
Branches spécialisées non épuisées (raid, Kolizéum, rêves, saisons) ; la différence de format de taux est documentée par le code et tests, pas un test client exécuté.
## Pour approfondir
- [diag-loot](diag-loot.md)
- [change-loot](change-loot.md)
- [change-xp](change-xp.md)
- [Équiper un objet et synchroniser l’inventaire](flow-equipment.md)
- [Progression et validation des quêtes](flow-quest-progress.md)

## Pinned sources
