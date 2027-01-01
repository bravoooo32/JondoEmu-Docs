# Monstres inattendus, absents ou mal placés

Un monstre est visible hors de sa zone, dans Astrub, dans un intérieur, ou revient après un combat.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Informations à relever
- Version exacte du client et commit du serveur ; mapId, subAreaId, ID du monstre, grade, MobId si disponible.
- Est-il visible pour tous ou seulement le personnage en quête ? Existe-t-il dès le redémarrage, au premier chargement ou après un combat ?
- Noter les mods et événements saisonniers actifs ; inspecter une copie de world.db en lecture seule.
## Arbre de diagnostic — vérifier dans cet ordre
1. Vérifier la correspondance MapSubareas.MapId → SubAreaId et Subareas.Monsters. Examiner aussi MapMobs (MembersJson). Si le monstre existe déjà dans les lignes, inspecter DatabaseManager.EnsureMobsSeeded/PopulateMapMobs, MapMob.Read puis le chargement dans MobSpawnManager.InitializeAndSpawnAll. Ne pas présumer que le profil réseau sélectionne aussi la base du monde.
2. Si les données initiales sont correctes mais le monstre apparaît au premier chargement ou après victoire, suivre GetMobsForMap → GenerateDynamicMobsForMap ou RespawnOneGroup → GetSpawnableMonsterIds. Cette méthode utilise le pool des groupes connus des cartes de la même sous-zone, exclut les groupes QuestSpawn/à Criterion et refiltre QuestOnly ; comparer le pool avant et après le bug.
3. Si le groupe est lié à une quête, vérifier content/monsters/groups.json (placement écrit appliqué au démarrage), puis MonsterFlags.IsQuest, QuestOnly, SeenBy et les Criterion ; si événement/monstre rare ou recherché, inspecter DressForEvents et les règles de placement. Ne pas bannir globalement un monstre légitime.
4. Si le groupe serveur est correct mais le client affiche un autre monstre, inspecter MapInformationMessages et MapActorMessages.MonsterGroup puis le profil réseau, au lieu de changer les données.
## Validation et invariants
- Test de régression : sur une carte affectée et une carte légitime, comparer les IDs des membres avant/après chargement et plusieurs repeuplements ; conserver les critères de quête, vérifier les deux personnages.
- Contrôler le cas d’une carte sans roster valide : ne jamais introduire des monstres d’une autre sous-zone comme solution de secours.
## Précédent documenté
Le test MonsterVetoTests.A_replenished_group_never_draws_the_monsters_of_a_written_quest_group cite les élémentaires du temps de la quête 2064 à Astrub et vérifie que le groupe écrit revient avec son critère Qa=2064. Ce précédent ne prouve pas la cause du nouveau bug.
## Outils de recherche pour l’IA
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
## Requêtes de lecture sur une copie de world.db
```sql
SELECT MapId, SubAreaId FROM MapSubareas WHERE MapId = :map_id;
SELECT Id, Monsters FROM Subareas WHERE Id = :subarea_id;
SELECT Id, MapId, MobId, CellId, MembersJson FROM MapMobs WHERE MapId = :map_id;
```
## Tests candidats, non exécutés ici
- `MonsterVetoTests` — `Jondo.Unity.Tests/World/MonsterVetoTests.cs:169`
- `MonsterVetoTests` — `Jondo.Unity.Tests/World/MonsterVetoTests.cs:142`
- `SubareaGroupSeedTests` — `Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs:12`
- `WildQuestMonsterTests` — `Jondo.Unity.Tests/World/WildQuestMonsterTests.cs:27`
```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~MonsterVetoTests|FullyQualifiedName~SubareaGroupSeedTests|FullyQualifiedName~WildQuestMonsterTests"
```
## Guides associés
- [Monde, cartes et interactions](monde.md)
- [Déboguer déplacement et interactions](debug-world.md)
- [Accès SQL et impact sur les données](database-access.md)
- [Catalogue de données JSON](data-catalog.md)
- [Déboguer un message réseau](debug-protocol.md)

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
