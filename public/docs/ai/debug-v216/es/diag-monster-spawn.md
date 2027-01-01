# Monstruos inesperados, ausentes o mal ubicados

**diag-monster-spawn · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Objetivo
Un monstruo aparece fuera de su zona, en Astrub, en interiores o vuelve después de un combate.

## Recopilar
- Versión exacta del cliente y commit del servidor; mapId, subAreaId, ID de monstruo, grado y MobId si está disponible.
- ¿Visible para todos o solo para el dueño de la misión? ¿Tras reiniciar, al cargar el mapa por primera vez o tras combatir?
- Registrar mods y eventos estacionales activos; inspeccionar una copia de world.db en modo de solo lectura.

## Diagnóstico / flujo
1. Comprobar MapSubareas.MapId → SubAreaId y Subareas.Monsters; inspeccionar MapMobs (MembersJson). Si el monstruo ya está en las filas, leer DatabaseManager.EnsureMobsSeeded/PopulateMapMobs, MapMob.Read y MobSpawnManager.InitializeAndSpawnAll. No suponer que el perfil de red selecciona los datos del mundo.
2. Si las filas iniciales son correctas pero aparece al cargar o tras vencer, seguir GetMobsForMap → GenerateDynamicMobsForMap o RespawnOneGroup → GetSpawnableMonsterIds. Toma grupos conocidos de la misma subzona, excluye QuestSpawn/criterios y vuelve a filtrar QuestOnly; comparar el conjunto antes y después.
3. Para grupos de misión comprobar content/monsters/groups.json (colocación escrita al iniciar) y MonsterFlags.IsQuest, QuestOnly, SeenBy y Criterion; para eventos/raros/buscados revisar DressForEvents y las reglas de colocación. No prohibir globalmente un monstruo legítimo.
4. Si los miembros del servidor son correctos pero el cliente muestra otro monstruo, revisar MapInformationMessages, MapActorMessages.MonsterGroup y perfil de red en lugar de cambiar datos.

## Evidencia del código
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

## Datos y persistencia
`MapSubareas`, `Subareas`, `MapMobs`, `Monsters`
- `SELECT MapId, SubAreaId FROM MapSubareas WHERE MapId = :map_id;` (read-only query candidate; verify local schema)
- `SELECT Id, Monsters FROM Subareas WHERE Id = :subarea_id;` (read-only query candidate; verify local schema)
- `SELECT Id, MapId, MobId, CellId, MembersJson FROM MapMobs WHERE MapId = :map_id;` (read-only query candidate; verify local schema)

SQL V217: [MapSubareas](../../sql-v217/tables/mapsubareas.md) · [Subareas](../../sql-v217/tables/subareas.md) · [MapMobs](../../sql-v217/tables/mapmobs.md) · [Monsters](../../sql-v217/tables/monsters.md)


## Pruebas candidatas (no ejecutadas)
- [Jondo.Unity.Tests/World/MonsterVetoTests.cs:169](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L169) — A_replenished_group_never_draws
- [Jondo.Unity.Tests/World/MonsterVetoTests.cs:142](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L142) — Astrub_sewers_load_and_replenish
- [Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs:12](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs#L12) — Only_a_subarea_without
- [Jondo.Unity.Tests/World/WildQuestMonsterTests.cs:27](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/WildQuestMonsterTests.cs#L27) — QuestOnly

## Límites / invariantes
- Regresión: comparar IDs de miembros antes/después de cargar y de varias reapariciones en mapas afectados y legítimos; conservar criterios y comprobar dos personajes.
- Comprobar un mapa sin lista válida: no sustituir nunca por monstruos de otra subzona.
MonsterVetoTests.A_replenished_group_never_draws_the_monsters_of_a_written_quest_group registra los elementales de la misión 2064 de Astrub y comprueba que el grupo escrito vuelve con Qa=2064. Este precedente no demuestra la causa del nuevo fallo.

## Grafo V215: llamadas, llamadores e impactos
[Grafo V215: llamadas, llamadores e impactos](../graph/diag-monster-spawn.md) · [JSON](../graph/diag-monster-spawn.json). 16 selected roots, 19/21 evidence positions mapped to a containing declaration. No runtime tests.

[Guía detallada existente](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/es/diag-monster-spawn.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/es/diag-monster-spawn.md).

## Contrato de verificación
No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.
