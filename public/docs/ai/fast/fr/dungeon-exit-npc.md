# PNJ de sortie absent

Vérifier déclaration de sortie, placement, modèle, dialogue, puis visibilité. Bworker : 104334851, npc 0; modèle 712, message 12884, réponse 14834 dans les données natives; placement exact non confirmé. Préserver dialogue d’entrée et porte alternative.

Code source (chemin:ligne) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/DungeonHandler.cs:553 — `public static (long Map, int Cell) AfterAWinIn(long characterId, long roomMapId)`
- Jondo.Unity.Server/Handlers/DungeonHandler.cs:590 — `internal static long ExitForReply(int npcId, long mapId, long reply)`
- Jondo.Unity.Server/Managers/Npcs.cs:71 — `public static bool VisibleNow(Spawn spawn)`
- Jondo.Unity.Server/Managers/Npcs.cs:627 — `public static IReadOnlyList<Spawn> OnMap(long mapId)`

Tests candidats non exécutés:
- Jondo.Unity.Tests/Quests/DungeonExitReplyTests.cs:87 — `public async Task A_reply_that_leaves_the_dungeon_also_hands_over_its_item_once()`

Données: content/world/dungeon_exits.json; content/npcs/spawns.json; content/npcs/dialogues.json; world.db: NpcTemplates, NpcSpawns.

Guide détaillé V212: [V212](../../topics/fr/diag-npc-visibility.md).

[Impact V214 (optionnel)](../../impact/topics/dungeon-exit-npc.json).
