# Botín y recompensas de combate

De victoria y grado a sorteo, asignación e inventario.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

Revisión estática del commit fijado, no traza runtime. Referencias y aliases comprobados en fuente; no mezclar perfiles.

## Cadena de ejecución

### 1. Liquidación de combate
EndFightAsync reclama liquidación una vez (TryClaimSettlement), luego PlanRewards crea plan por FightId. Casos recaudador/prisma, Koliseo, ReparteBotin y sueño recuerdo. Excluye invocaciones, ilusiones, abandonos y no ganadores salvo sueño terminado; PayingMonsters selecciona miembros admisibles.
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14760](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14760) — `private static async Task EndFightAsync(FightInstance fight)`
- [Jondo.Unity.Server/Handlers/FightRewards.cs:141](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L141) — `internal static void PlanRewards`
- [Jondo.Unity.Server/Handlers/FightRewards.cs:122](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L122) — `internal static IEnumerable<Fighter> PayingMonsters`
### 2. Tasas y prospección
PlanRewards activa SessionContext del receptor antes de RollLoot. ProspectingOf combina suerte, equipo y alteraciones; DropMultiplier limita 1–2,5. GetMonsterDrops lee catálogo y grado base cero (3.6 claves individuales; 3.8 array o claves antiguas; exceso reutiliza último). GroupPreview es distinto. MonsterCatalogue lee MonsterTemplates.Data; la ruta real usa row.Percent y MonsterTemplate.Chances (DropPercentForGrade es auxiliar de la misma regla).
- [Jondo.Unity.Server/Handlers/FightRewards.cs:91](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L91) — `internal static int ProspectingOf`
- [Jondo.Unity.Server/Handlers/FightRewards.cs:112](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L112) — `internal static double DropMultiplier`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15874](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15874) — `private static Dictionary<int, int> RollLoot`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5318](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5318) — `public static List<MonsterDrop> GetMonsterDrops`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5346](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5346) — `internal static double DropPercentForGrade`
- [Jondo.Unity.Server/Managers/MonsterCatalogue.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterCatalogue.cs#L63) — `SELECT Id, NameId, Look, Data FROM MonsterTemplates`
- [Jondo.Unity.Server/Managers/MonsterCatalogue.cs:231](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterCatalogue.cs#L231) — `internal double Percent(int grade)`
- [Jondo.Unity.Server/Managers/MonsterCatalogue.cs:255](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MonsterCatalogue.cs#L255) — `internal static ImmutableArray<double> Chances`
### 3. Cálculo del sorteo
Para filas admisibles, SeLoLleva comprueba inventario y botín ya sorteado. Drop normal: prospección y anomalía salvo NoProspecting, mercenario si procede, desafío, Almanax, DropBonusPercent; éxito añade unidad. GlobalDrops sigue ruta separada sin ese multiplicador; monedas Jondo, fragmentos, misiones y botín aleatorio tienen reglas propias. Sueños usan DreamLootOf.
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15965](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15965) — `if (!SeLoLleva(fight, drop.ReceiverCriterion, Held, monster.MonsterId)) continue;`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15969](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15969) — `double chance = drop.NoProspecting ? drop.PercentDrop`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15990](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15990) — `DatabaseManager.GetMonsterGlobalDrops`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:16019](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L16019) — `Managers.QuestFightDrops.All`
### 4. Asignación y XP
El plan calcula XP aparte (niveles, sabiduría, bonus, límite) y kamas (parte de prospección). RouteSharedLoot permite política de receptor conservando objetos ligados al ganador u Own. Mismo plan para pantalla y entrega.
- [Jondo.Unity.Server/Handlers/FightRewards.cs:182](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L182) — `int extra = ChallengeWatcher.EndBonus`
- [Jondo.Unity.Server/Handlers/FightRewards.cs:257](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L257) — `xp = ExperienceLimit.ApplyFor`
- [Jondo.Unity.Server/Handlers/FightRewards.cs:296](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L296) — `internal static void RouteSharedLoot`
### 5. Persistencia
TerminarParaUnoAsync lee RewardOf; EntregarBotin separa bonus pendientes, piezas con efectos y recursos apilables. AddPieceToInventory / AddItemsToInventory escribe CharacterItems y recarga LoadInventory. Fallback RollFightLoot sin plan si reglas permiten. Hooks de victoria de misión después del botín para preservar criterios.
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14891](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14891) — `private static async Task TerminarParaUnoAsync`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15001](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15001) — `EntregarBotin(Managers.GuildRaidManager.ForTheBag(GameState.CharacterId, loot), out caidos, suyo.Perfect)`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:16156](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L16156) — `private static void EntregarBotin`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:6426](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L6426) — `public static List<PlayerItem> AddItemsToInventory`
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:6479](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L6479) — `public static PlayerItem AddPieceToInventory`
### 6. Eventos salientes
Guarda personaje si hay ganancia. FightEndEvent contiene resultados; UID previos reciben ObjectQuantityEvent con total, nuevos ObjectAddedEvent. Pantalla de victoria no prueba escritura correcta.
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15082](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15082) — `if (xpGained > 0 || kamas > 0 || loot.Count > 0) DatabaseManager.SaveCurrentCharacter()`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15116](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15116) — `await session.SendAsync(new Game.FightEndEvent`
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15140](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15140) — `if (yaLasTenia.Contains(pieza.Uid))`
## Datos y almacenamiento
- `MonsterCatalogue`, `content/quests/fight_drops.json`, `content/fights/level_drops.json`, `ServerSettings.Current.DropBonusPercent`
- `MonsterTemplates`, `CharacterItems`, `Characters`
## Mensajes y perfiles
| Message | 3.6.10.10 | 3.8.1.2 | 3.8.2.5 |
| --- | --- | --- | --- |
| `FightEndEvent` | [jyg](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L2616) | [jxa](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L2665) | [jyd](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L2620) |
| `ObjectQuantityEvent` | [ivj](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1240) | [ivs](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1289) | [iuv](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1244) |
| `ObjectAddedEvent` | [iua](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L1056) | [iwn](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L1160) | [iuu](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L1115) |
| `CharacterExperienceGainEvent` | [kuf](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Mappings/game-3.6.10.10.json#L7550) | [kuz](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.1.2/game.json#L7226) | [kwh](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/Profiles/3.8.2.5/game.json#L7364) |
## Pruebas a consultar (no ejecutadas en V5)
- [Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs#L42) — `The_array_gives_each_grade_its_own_value_the_sixth_included`
- [Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ProspectingLootTests.cs#L34) — `Prospecting_belongs_to_the_player_who_rolls_the_loot`
- [Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ProspectingLootTests.cs#L59) — `It_only_grows_and_never_passes_the_cap`
## Riesgos de regresión
Comprobar sorteo real frente a vista previa, criterios, asignación y persistencia. No convertir bonus de probabilidad en cantidad ni duplicar liquidación.
## Límites
Ramas especiales no agotadas (raid, Koliseo, sueños, temporadas); diferencia de formato apoyada por código/pruebas, no cliente ejecutado.
## Lectura adicional
- [diag-loot](diag-loot.md)
- [change-loot](change-loot.md)
- [change-xp](change-xp.md)
- [Equipar un objeto y sincronizar inventario](flow-equipment.md)
- [Progreso y validación de misiones](flow-quest-progress.md)

## Pinned sources
