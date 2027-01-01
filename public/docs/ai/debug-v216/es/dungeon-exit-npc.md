# PNJ de salida ausente

**dungeon-exit-npc · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Revisar declaración de salida, ubicación, modelo, diálogo y visibilidad. Bworker: 104334851, npc 0; modelo 712, mensaje 12884, respuesta 14834; posición exacta no confirmada. Conservar diálogo de entrada y puerta alternativa.

Código fuente (ruta:línea) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/DungeonHandler.cs:553 — `public static (long Map, int Cell) AfterAWinIn(long characterId, long roomMapId)`
- Jondo.Unity.Server/Handlers/DungeonHandler.cs:590 — `internal static long ExitForReply(int npcId, long mapId, long reply)`
- Jondo.Unity.Server/Managers/Npcs.cs:71 — `public static bool VisibleNow(Spawn spawn)`
- Jondo.Unity.Server/Managers/Npcs.cs:627 — `public static IReadOnlyList<Spawn> OnMap(long mapId)`

Pruebas candidatas no ejecutadas:
- Jondo.Unity.Tests/Quests/DungeonExitReplyTests.cs:87 — `public async Task A_reply_that_leaves_the_dungeon_also_hands_over_its_item_once()`

Datos: content/world/dungeon_exits.json; content/npcs/spawns.json; content/npcs/dialogues.json; world.db: NpcTemplates, NpcSpawns.

SQL V217: [NpcTemplates](../../sql-v217/tables/npctemplates.md) · [NpcSpawns](../../sql-v217/tables/npcspawns.md)



Guía detallada V212: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/es/diag-npc-visibility.md).

[Impacto V214 (opcional)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/dungeon-exit-npc.json).


## Grafo V215: llamadas, llamadores e impactos
[Grafo V215: llamadas, llamadores e impactos](../graph/dungeon-exit-npc.md) · [JSON](../graph/dungeon-exit-npc.json). 4 selected roots, 4/4 evidence positions mapped to a containing declaration. No runtime tests.

[Guía detallada existente](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/es/dungeon-exit-npc.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/es/dungeon-exit-npc.md).

## Contrato de verificación
No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.
