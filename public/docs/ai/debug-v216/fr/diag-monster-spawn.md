# Monstres inattendus, absents ou mal placés

**diag-monster-spawn · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## But
Un monstre est visible hors de sa zone, dans Astrub, dans un intérieur, ou revient après un combat.

## À recueillir
- Version exacte du client et commit du serveur ; mapId, subAreaId, ID du monstre, grade, MobId si disponible.
- Est-il visible pour tous ou seulement le personnage en quête ? Existe-t-il dès le redémarrage, au premier chargement ou après un combat ?
- Noter les mods et événements saisonniers actifs ; inspecter une copie de world.db en lecture seule.

## Diagnostic / chemin d’exécution
1. Vérifier la correspondance MapSubareas.MapId → SubAreaId et Subareas.Monsters. Examiner aussi MapMobs (MembersJson). Si le monstre existe déjà dans les lignes, inspecter DatabaseManager.EnsureMobsSeeded/PopulateMapMobs, MapMob.Read puis le chargement dans MobSpawnManager.InitializeAndSpawnAll. Ne pas présumer que le profil réseau sélectionne aussi la base du monde.
2. Si les données initiales sont correctes mais le monstre apparaît au premier chargement ou après victoire, suivre GetMobsForMap → GenerateDynamicMobsForMap ou RespawnOneGroup → GetSpawnableMonsterIds. Cette méthode utilise le pool des groupes connus des cartes de la même sous-zone, exclut les groupes QuestSpawn/à Criterion et refiltre QuestOnly ; comparer le pool avant et après le bug.
3. Si le groupe est lié à une quête, vérifier content/monsters/groups.json (placement écrit appliqué au démarrage), puis MonsterFlags.IsQuest, QuestOnly, SeenBy et les Criterion ; si événement/monstre rare ou recherché, inspecter DressForEvents et les règles de placement. Ne pas bannir globalement un monstre légitime.
4. Si le groupe serveur est correct mais le client affiche un autre monstre, inspecter MapInformationMessages et MapActorMessages.MonsterGroup puis le profil réseau, au lieu de changer les données.

## Preuves du code source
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

## Données et stockage
`MapSubareas`, `Subareas`, `MapMobs`, `Monsters`
- `SELECT MapId, SubAreaId FROM MapSubareas WHERE MapId = :map_id;` (read-only query candidate; verify local schema)
- `SELECT Id, Monsters FROM Subareas WHERE Id = :subarea_id;` (read-only query candidate; verify local schema)
- `SELECT Id, MapId, MobId, CellId, MembersJson FROM MapMobs WHERE MapId = :map_id;` (read-only query candidate; verify local schema)

SQL V217: [MapSubareas](../../sql-v217/tables/mapsubareas.md) · [Subareas](../../sql-v217/tables/subareas.md) · [MapMobs](../../sql-v217/tables/mapmobs.md) · [Monsters](../../sql-v217/tables/monsters.md)


## Tests candidats (non exécutés)
- [Jondo.Unity.Tests/World/MonsterVetoTests.cs:169](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L169) — A_replenished_group_never_draws
- [Jondo.Unity.Tests/World/MonsterVetoTests.cs:142](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L142) — Astrub_sewers_load_and_replenish
- [Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs:12](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs#L12) — Only_a_subarea_without
- [Jondo.Unity.Tests/World/WildQuestMonsterTests.cs:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/WildQuestMonsterTests.cs#L27) — QuestOnly

## Limites / invariants
- Test de régression : sur une carte affectée et une carte légitime, comparer les IDs des membres avant/après chargement et plusieurs repeuplements ; conserver les critères de quête, vérifier les deux personnages.
- Contrôler le cas d’une carte sans roster valide : ne jamais introduire des monstres d’une autre sous-zone comme solution de secours.
Le test MonsterVetoTests.A_replenished_group_never_draws_the_monsters_of_a_written_quest_group cite les élémentaires du temps de la quête 2064 à Astrub et vérifie que le groupe écrit revient avec son critère Qa=2064. Ce précédent ne prouve pas la cause du nouveau bug.

## Graphe V215 : appels, appelants et impacts
[Graphe V215 : appels, appelants et impacts](../graph/diag-monster-spawn.md) · [JSON](../graph/diag-monster-spawn.json). 16 selected roots, 19/21 evidence positions mapped to a containing declaration. No runtime tests.

[Guide détaillé existant](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/fr/diag-monster-spawn.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/fr/diag-monster-spawn.md).

## Contrat de vérification
Ne pas supposer que le bug est causé par une référence. Ouvre le code du commit, vérifie les conditions et les données, puis propose une correction minimale et un test ciblé. Ne prétends pas avoir compilé ou exécuté sans résultat.
