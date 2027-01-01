# Generación y reposición de monstruos

De la subzona a los grupos visibles y su reposición tras la victoria.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

Revisión estática del commit fijado, no traza runtime. Referencias y aliases comprobados en fuente; no mezclar perfiles.

## Cadena de ejecución

### 1. Inicio
Al iniciar, DatabaseManager.EnsureMobsSeeded comprueba MapMobs. Si hay grupos, solo completa subzonas con lista propia y ninguna fila de grupo. Si no, cuando Monsters está vacía, importa los tres JSON de Paths.DataDir (alternativa dofus3_data). Los errores de importación revierten la transacción y se registran.
- [Jondo.Unity.Server/Program.cs:164](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Program.cs#L164) — `Managers.MobSpawnManager.InitializeAndSpawnAll(cells)`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:709](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L709) — `EnsureMobsSeeded(worldConnection, cells)`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1163](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1163) — `private static void EnsureMobsSeeded`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1297](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1297) — `private static HashSet<int> SubareasWithoutGroups`
### 2. Población SQL
PopulateMapMobs vincula MapSubareas con Subareas.Monsters en memoria, carga grados de Monsters, excluye candidatos no errantes y jefes fuera de su mazmorra; sortea 2–4 grupos de 1–8 miembros, celda interior transitable y grado indexado desde cero. Inserta MapMobs en transacción con IDs negativos. Sin lista no hay grupo.
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1314](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1314) — `private static void PopulateMapMobs`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1410](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1410) — `MobSpawnManager.RoamingRoster(allowedMonsters, monsters)`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:1396](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L1396) — `INSERT INTO MapMobs (MapId, MobId, CellId, MembersJson)`
### 3. Carga y filtrado
InitializeAndSpawnAll inicializa celdas antes de poblar, carga plantillas, flags y listas, lee MapMob.Read. Excluye mapas vetados, miembros de misión, jefes desplazados y grupos vacíos; aplica reglas raras, buscados, Incarnam y aventura. Compone salas, aplica grupos escritos, guarda _asLoaded, limpia _bySubArea y reserva IDs.
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:427](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L427) — `internal static void InitializeAndSpawnAll`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:521](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L521) — `var definitions = MapMob.Read(connection)`
- [Jondo.Unity.Server/Managers/MapMob.cs:16](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MapMob.cs#L16) — `internal static List<MapMob> Read`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:636](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L636) — `ComposeDungeonRooms();`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:640](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L640) — `AplicarLosEscritos(LoadWritten(WrittenFile), running: false)`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:646](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L646) — `_asLoaded = _mapMobs.ToDictionary`
### 4. Generación bajo demanda
GetMobsForMap sirve grupos en memoria bajo bloqueo y conserva mapas vaciados a propósito. Si no, GenerateDynamicMobsForMap excluye vetos y merkasakos, compone salas aparte y obtiene la lista de grupos de mapas de la misma subzona. Excluye QuestSpawn y Criterion y filtra la caché con QuestOnly; excepción hábitat Osatopia/Incarnam. BuildRandomGroup rechaza listas/celdas vacías y celdas ocupadas.
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1523](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1523) — `public static List<MobGroup> GetMobsForMap`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1773](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1773) — `private static List<MobGroup> GenerateDynamicMobsForMap`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1607](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1607) — `private static List<int> GetSpawnableMonsterIds`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1649](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1649) — `private static MobGroup? BuildRandomGroup`
### 5. Visibilidad del grupo
LiveSource.Actors solicita grupos de session.MapId; solo grupos no vacíos, fuera de combate y visibles (SeenBy) se proyectan con MonsterGroup. El primer miembro es líder, se codifican alternativas modulares y grados. Snapshot crea MapComplementaryInformationEvent; el modo vecinos completa con lotes GameRolePlayShowActorsEvent.
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:129](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L129) — `foreach (var group in MobSpawnManager.GetMobsForMap`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:331](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L331) — `public static bool SeenBy(GameSession session`
- [Jondo.Unity.Server/Network/MapActorMessages.cs:84](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapActorMessages.cs#L84) — `internal static ActorPositionInformation MonsterGroup(MobSpawnManager.MobGroup group, bool hardcore)`
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:92](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L92) — `internal MapComplementaryInformationEvent Snapshot`
### 6. Reposición
Una victoria elimina el grupo solo si FightRules y SettlesTheGroup lo permiten. Misiones de limpiar mapa lo dejan vacío temporalmente; sueño, raid, retirada y puertas pueden impedir volver. Prioridad RestoreWritten, después RecomposeDungeonRoom o RespawnOneGroup con lista y celdas libres. El reemplazo puede ser null.
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15206](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15206) — `if (won && fight.Reglas.BorraElGrupoAlGanar && SettlesTheGroup(fight))`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1876](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1876) — `public static MobGroup? RestoreWritten`
- [Jondo.Unity.Server/Managers/MobSpawnManager.cs:1835](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MobSpawnManager.cs#L1835) — `public static MobGroup? RespawnOneGroup`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15235](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15235) — `MobSpawnManager.RecomposeDungeonRoom(fight.RoleplayMapId)`
## Datos y almacenamiento
- `Paths.DataDir/monsters.json`, `Paths.DataDir/subareas.json`, `Paths.DataDir/maps_information.json`, `content/monsters/groups.json`
- `Monsters`, `Subareas`, `MapSubareas`, `MapMobs`
## Mensajes y perfiles
| Message | 3.6.10.10 | 3.8.1.2 | 3.8.2.5 |
| --- | --- | --- | --- |
| `MapInformationRequest` | [jrh](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1471) | [jro](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1520) | [jsq](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1475) |
| `MapComplementaryInformationEvent` | [jss](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1623) | [jti](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1672) | [jrj](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1627) |
| `GameRolePlayShowActorsEvent` | [jsn](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1603) | [jst](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1652) | [jsh](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1607) |
## Pruebas a consultar (no ejecutadas en V5)
- [Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs:12](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/SubareaGroupSeedTests.cs#L12) — `Only_a_subarea_without_a_single_group_is_given_some`
- [Jondo.Unity.Tests/World/MonsterVetoTests.cs:169](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L169) — `A_replenished_group_never_draws_the_monsters_of_a_written_quest_group`
- [Jondo.Unity.Tests/World/MonsterVetoTests.cs:312](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L312) — `A_vetoed_map_stays_empty_however_many_times_it_is_asked`
- [Jondo.Unity.Tests/World/MonsterVetoTests.cs:435](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/MonsterVetoTests.cs#L435) — `The_seeded_groups_stand_on_walkable_cells`
## Riesgos de regresión
No ampliar la lista a otra subzona; probar mapa válido/vetado, grupo de misión y victoria multijugador. Cambiar semilla no repara datos persistidos automáticamente.
## Límites
Reglas especializadas (eventos, raids, mazmorras) no agotadas; datos de cliente y tráfico real no probados.
## Lectura adicional
- [diag-monster-spawn](diag-monster-spawn.md)
- [Carga y visibilidad del mapa](flow-map-information.md)
- [Botín y recompensas de combate](flow-fight-rewards.md)

## Pinned sources
