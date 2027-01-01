# PNJ de salida ausente

Revisar declaración de salida, ubicación, modelo, diálogo y visibilidad. Bworker: 104334851, npc 0; modelo 712, mensaje 12884, respuesta 14834; posición exacta no confirmada. Conservar diálogo de entrada y puerta alternativa.

Código fuente (ruta:línea) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/DungeonHandler.cs:553 — `public static (long Map, int Cell) AfterAWinIn(long characterId, long roomMapId)`
- Jondo.Unity.Server/Handlers/DungeonHandler.cs:590 — `internal static long ExitForReply(int npcId, long mapId, long reply)`
- Jondo.Unity.Server/Managers/Npcs.cs:71 — `public static bool VisibleNow(Spawn spawn)`
- Jondo.Unity.Server/Managers/Npcs.cs:627 — `public static IReadOnlyList<Spawn> OnMap(long mapId)`

Pruebas candidatas no ejecutadas:
- Jondo.Unity.Tests/Quests/DungeonExitReplyTests.cs:87 — `public async Task A_reply_that_leaves_the_dungeon_also_hands_over_its_item_once()`

Datos: content/world/dungeon_exits.json; content/npcs/spawns.json; content/npcs/dialogues.json; world.db: NpcTemplates, NpcSpawns.

Guía detallada V212: [V212](../../topics/es/diag-npc-visibility.md).

[Impacto V214 (opcional)](../../impact/topics/dungeon-exit-npc.json).
