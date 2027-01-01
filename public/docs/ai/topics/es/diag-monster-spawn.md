# Monstruos inesperados, ausentes o mal ubicados

Un monstruo aparece fuera de su zona, en Astrub, en interiores o vuelve después de un combate.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Información que recopilar
- Versión exacta del cliente y commit del servidor; mapId, subAreaId, ID de monstruo, grado y MobId si está disponible.
- ¿Visible para todos o solo para el dueño de la misión? ¿Tras reiniciar, al cargar el mapa por primera vez o tras combatir?
- Registrar mods y eventos estacionales activos; inspeccionar una copia de world.db en modo de solo lectura.
## Árbol de diagnóstico — comprobar en este orden
1. Comprobar MapSubareas.MapId → SubAreaId y Subareas.Monsters; inspeccionar MapMobs (MembersJson). Si el monstruo ya está en las filas, leer DatabaseManager.EnsureMobsSeeded/PopulateMapMobs, MapMob.Read y MobSpawnManager.InitializeAndSpawnAll. No suponer que el perfil de red selecciona los datos del mundo.
2. Si las filas iniciales son correctas pero aparece al cargar o tras vencer, seguir GetMobsForMap → GenerateDynamicMobsForMap o RespawnOneGroup → GetSpawnableMonsterIds. Toma grupos conocidos de la misma subzona, excluye QuestSpawn/criterios y vuelve a filtrar QuestOnly; comparar el conjunto antes y después.
3. Para grupos de misión comprobar content/monsters/groups.json (colocación escrita al iniciar) y MonsterFlags.IsQuest, QuestOnly, SeenBy y Criterion; para eventos/raros/buscados revisar DressForEvents y las reglas de colocación. No prohibir globalmente un monstruo legítimo.
4. Si los miembros del servidor son correctos pero el cliente muestra otro monstruo, revisar MapInformationMessages, MapActorMessages.MonsterGroup y perfil de red en lugar de cambiar datos.
## Validación e invariantes
- Regresión: comparar IDs de miembros antes/después de cargar y de varias reapariciones en mapas afectados y legítimos; conservar criterios y comprobar dos personajes.
- Comprobar un mapa sin lista válida: no sustituir nunca por monstruos de otra subzona.
## Precedente documentado
MonsterVetoTests.A_replenished_group_never_draws_the_monsters_of_a_written_quest_group registra los elementales de la misión 2064 de Astrub y comprueba que el grupo escrito vuelve con Qa=2064. Este precedente no demuestra la causa del nuevo fallo.
## Herramientas de búsqueda IA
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
## Consultas de lectura en copia de world.db
```sql
SELECT MapId, SubAreaId FROM MapSubareas WHERE MapId = :map_id;
SELECT Id, Monsters FROM Subareas WHERE Id = :subarea_id;
SELECT Id, MapId, MobId, CellId, MembersJson FROM MapMobs WHERE MapId = :map_id;
```
## Pruebas candidatas, no ejecutadas aquí
- `MonsterVetoTests` — `Jondo.Unity.Tests/World/MonsterVetoTests.cs:169`
- `MonsterVetoTests` — `Jondo.Unity.Tests/World/MonsterVetoTests.cs:142`
- `SubareaGroupSeedTests` — `Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs:12`
- `WildQuestMonsterTests` — `Jondo.Unity.Tests/World/WildQuestMonsterTests.cs:27`
```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~MonsterVetoTests|FullyQualifiedName~SubareaGroupSeedTests|FullyQualifiedName~WildQuestMonsterTests"
```
## Guías relacionadas
- [Mundo, mapas e interacciones](monde.md)
- [Depurar movimiento e interacciones](debug-world.md)
- [Accesos SQL e impacto de datos](database-access.md)
- [Catálogo de datos JSON](data-catalog.md)
- [Depurar un mensaje de red](debug-protocol.md)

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
