# Missing dungeon exit NPC

Check exit declaration, spawn, template, dialogue, then visibility. Bworker: 104334851, npc 0; template 712, message 12884, reply 14834 in native data; exact placement unconfirmed. Keep entrance dialogue and alternate door.

Source (path:line) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/DungeonHandler.cs:553 — `public static (long Map, int Cell) AfterAWinIn(long characterId, long roomMapId)`
- Jondo.Unity.Server/Handlers/DungeonHandler.cs:590 — `internal static long ExitForReply(int npcId, long mapId, long reply)`
- Jondo.Unity.Server/Managers/Npcs.cs:71 — `public static bool VisibleNow(Spawn spawn)`
- Jondo.Unity.Server/Managers/Npcs.cs:627 — `public static IReadOnlyList<Spawn> OnMap(long mapId)`

Candidate tests not run:
- Jondo.Unity.Tests/Quests/DungeonExitReplyTests.cs:87 — `public async Task A_reply_that_leaves_the_dungeon_also_hands_over_its_item_once()`

Data: content/world/dungeon_exits.json; content/npcs/spawns.json; content/npcs/dialogues.json; world.db: NpcTemplates, NpcSpawns.

V212 detailed guide: [V212](../../topics/en/diag-npc-visibility.md).

[V214 impact (optional)](../../impact/topics/dungeon-exit-npc.json).
