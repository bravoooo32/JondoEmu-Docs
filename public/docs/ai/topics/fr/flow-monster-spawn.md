# Génération et repeuplement des monstres

De la sous-zone aux groupes visibles, puis au remplacement après victoire.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

Revue statique du commit épinglé, pas une trace runtime. Les références et alias sont vérifiés dans la source; ne pas mélanger les profils.

## Chaîne d’exécution

### 1. Initialisation
Au démarrage, DatabaseManager.EnsureMobsSeeded contrôle MapMobs. Si des groupes existent, seules les sous-zones avec roster et aucune ligne de groupe sont complétées. Sinon, si Monsters est vide, import des trois JSON du dossier Paths.DataDir (repli dofus3_data). Les exceptions d’import annulent la transaction et sont journalisées.
- [Jondo.Unity.Server/Program.cs:164](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Program.cs#L164) — `Managers.MobSpawnManager.InitializeAndSpawnAll(cells)`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:709](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L709) — `EnsureMobsSeeded(worldConnection, cells)`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1163](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1163) — `private static void EnsureMobsSeeded`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1297](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1297) — `private static HashSet<int> SubareasWithoutGroups`
### 2. Peuplement SQL
PopulateMapMobs joint MapSubareas à Subareas.Monsters en mémoire, charge les grades de Monsters, élimine les candidats non itinérants et les boss hors donjon ; tire 2–4 groupes de 1–8 membres, une cellule intérieure praticable et un grade indexé à zéro. Écrit MapMobs en transaction avec identifiants négatifs. Aucun groupe si roster absent.
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1314](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1314) — `private static void PopulateMapMobs`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1410](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1410) — `MobSpawnManager.RoamingRoster(allowedMonsters, monsters)`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1396](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1396) — `INSERT INTO MapMobs (MapId, MobId, CellId, MembersJson)`
### 3. Chargement et filtrage
InitializeAndSpawnAll initialise les cellules avant le peuplement, charge les templates, les flags et rosters, lit MapMob.Read. Écarte cartes interdites, membres de quête, boss déplacés et groupes vides; applique les règles rares, recherchés, Incarnam et aventure. Compose les salles de donjon, applique les placements écrits, mémorise _asLoaded, vide le cache _bySubArea et réserve les IDs.
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:427](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L427) — `internal static void InitializeAndSpawnAll`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:521](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L521) — `var definitions = MapMob.Read(connection)`
- [Jondo.Unity.Server/Managers/MapMob.cs:16](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MapMob.cs#L16) — `internal static List<MapMob> Read`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:636](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L636) — `ComposeDungeonRooms();`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:640](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L640) — `AplicarLosEscritos(LoadWritten(WrittenFile), running: false)`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:646](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L646) — `_asLoaded = _mapMobs.ToDictionary`
### 4. Génération à la demande
GetMobsForMap sert les groupes mémorisés sous verrou et préserve les cartes vidées volontairement. Sinon GenerateDynamicMobsForMap exclut les vetos et havre-sacs, compose les salles de donjon séparément, puis récupère le pool des groupes des cartes de même sous-zone. QuestSpawn et Criterion sont exclus, QuestOnly refiltre le cache ; exception habitat Osatopia/Incarnam. BuildRandomGroup refuse pool/cellules vides et cellules déjà occupées.
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1523](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1523) — `public static List<MobGroup> GetMobsForMap`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1773](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1773) — `private static List<MobGroup> GenerateDynamicMobsForMap`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1607](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1607) — `private static List<int> GetSpawnableMonsterIds`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1649](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1649) — `private static MobGroup? BuildRandomGroup`
### 5. Visibilité du groupe
LiveSource.Actors demande les groupes de session.MapId; seuls les groupes non vides, hors combat et SeenBy pour ce personnage sont projetés par MonsterGroup. Le premier membre est le chef; les alternatives modulaires et grades sont encodés dans l’acteur. Snapshot produit MapComplementaryInformationEvent ; en mode voisins, des lots GameRolePlayShowActorsEvent complètent la carte.
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:129](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L129) — `foreach (var group in MobSpawnManager.GetMobsForMap`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:331](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L331) — `public static bool SeenBy(GameSession session`
- [Jondo.Unity.Server/Network/MapActorMessages.cs:84](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapActorMessages.cs#L84) — `internal static ActorPositionInformation MonsterGroup(MobSpawnManager.MobGroup group, bool hardcore)`
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:92](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L92) — `internal MapComplementaryInformationEvent Snapshot`
### 6. Repeuplement
Une victoire ne retire le groupe que si FightRules et SettlesTheGroup le permettent. Les cartes à nettoyer sont laissées vides temporairement; rêve, raid, retrait et gate peuvent empêcher le retour. Priorité au RestoreWritten, puis RecomposeDungeonRoom ou RespawnOneGroup, qui utilise le même pool et les cellules libres. Le remplacement peut être null.
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15206](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15206) — `if (won && fight.Reglas.BorraElGrupoAlGanar && SettlesTheGroup(fight))`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1876](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1876) — `public static MobGroup? RestoreWritten`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1835](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1835) — `public static MobGroup? RespawnOneGroup`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15235](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15235) — `MobSpawnManager.RecomposeDungeonRoom(fight.RoleplayMapId)`
## Données et stockage
- `Paths.DataDir/monsters.json`, `Paths.DataDir/subareas.json`, `Paths.DataDir/maps_information.json`, `content/monsters/groups.json`
- `Monsters`, `Subareas`, `MapSubareas`, `MapMobs`
## Messages et profils
| Message | 3.6.10.10 | 3.8.1.2 | 3.8.2.5 |
| --- | --- | --- | --- |
| `MapInformationRequest` | [jrh](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1471) | [jro](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1520) | [jsq](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1475) |
| `MapComplementaryInformationEvent` | [jss](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1623) | [jti](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1672) | [jrj](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1627) |
| `GameRolePlayShowActorsEvent` | [jsn](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1603) | [jst](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1652) | [jsh](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1607) |
## Tests à lire (non exécutés en V5)
- [Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs:12](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs#L12) — `Only_a_subarea_without_a_single_group_is_given_some`
- [Jondo.Unity.Tests/World/MonsterVetoTests.cs:169](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L169) — `A_replenished_group_never_draws_the_monsters_of_a_written_quest_group`
- [Jondo.Unity.Tests/World/MonsterVetoTests.cs:312](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L312) — `A_vetoed_map_stays_empty_however_many_times_it_is_asked`
- [Jondo.Unity.Tests/World/MonsterVetoTests.cs:435](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L435) — `The_seeded_groups_stand_on_walkable_cells`
## Risques de régression
Ne pas élargir le pool à une autre sous-zone; tester carte légitime, carte interdite, groupe de quête et victoire à plusieurs. Une modification du seed ne corrige pas automatiquement les données déjà persistées.
## Limites
Règles spécialisées (tous événements, raids, donjons) non épuisées; données client locales et trafic réel non testés.
## Pour approfondir
- [diag-monster-spawn](diag-monster-spawn.md)
- [Chargement de carte et visibilité](flow-map-information.md)
- [Butin et récompenses de combat](flow-fight-rewards.md)

## Pinned sources
