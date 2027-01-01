# Missing dungeon exit NPC

**dungeon-exit-npc · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Check exit declaration, spawn, template, dialogue, then visibility. Bworker: 104334851, npc 0; template 712, message 12884, reply 14834 in native data; exact placement unconfirmed. Keep entrance dialogue and alternate door.

Source (path:line) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/DungeonHandler.cs:553 — `public static (long Map, int Cell) AfterAWinIn(long characterId, long roomMapId)`
- Jondo.Unity.Server/Handlers/DungeonHandler.cs:590 — `internal static long ExitForReply(int npcId, long mapId, long reply)`
- Jondo.Unity.Server/Managers/Npcs.cs:71 — `public static bool VisibleNow(Spawn spawn)`
- Jondo.Unity.Server/Managers/Npcs.cs:627 — `public static IReadOnlyList<Spawn> OnMap(long mapId)`

Candidate tests not run:
- Jondo.Unity.Tests/Quests/DungeonExitReplyTests.cs:87 — `public async Task A_reply_that_leaves_the_dungeon_also_hands_over_its_item_once()`

Data: content/world/dungeon_exits.json; content/npcs/spawns.json; content/npcs/dialogues.json; world.db: NpcTemplates, NpcSpawns.

SQL V217: [NpcTemplates](../../sql-v217/tables/npctemplates.md) · [NpcSpawns](../../sql-v217/tables/npcspawns.md)



V212 detailed guide: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/en/diag-npc-visibility.md).

[V214 impact (optional)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/dungeon-exit-npc.json).


## V215 graph: calls, callers and impacts
[V215 graph: calls, callers and impacts](../graph/dungeon-exit-npc.md) · [JSON](../graph/dungeon-exit-npc.json). 4 selected roots, 4/4 evidence positions mapped to a containing declaration. No runtime tests.

[Existing detailed guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/en/dungeon-exit-npc.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/en/dungeon-exit-npc.md).

## Verification contract
Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
