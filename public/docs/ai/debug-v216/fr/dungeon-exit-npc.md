# PNJ de sortie absent

**dungeon-exit-npc · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Vérifier déclaration de sortie, placement, modèle, dialogue, puis visibilité. Bworker : 104334851, npc 0; modèle 712, message 12884, réponse 14834 dans les données natives; placement exact non confirmé. Préserver dialogue d’entrée et porte alternative.

Code source (chemin:ligne) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/DungeonHandler.cs:553 — `public static (long Map, int Cell) AfterAWinIn(long characterId, long roomMapId)`
- Jondo.Unity.Server/Handlers/DungeonHandler.cs:590 — `internal static long ExitForReply(int npcId, long mapId, long reply)`
- Jondo.Unity.Server/Managers/Npcs.cs:71 — `public static bool VisibleNow(Spawn spawn)`
- Jondo.Unity.Server/Managers/Npcs.cs:627 — `public static IReadOnlyList<Spawn> OnMap(long mapId)`

Tests candidats non exécutés:
- Jondo.Unity.Tests/Quests/DungeonExitReplyTests.cs:87 — `public async Task A_reply_that_leaves_the_dungeon_also_hands_over_its_item_once()`

Données: content/world/dungeon_exits.json; content/npcs/spawns.json; content/npcs/dialogues.json; world.db: NpcTemplates, NpcSpawns.

SQL V217: [NpcTemplates](../../sql-v217/tables/npctemplates.md) · [NpcSpawns](../../sql-v217/tables/npcspawns.md)



Guide détaillé V212: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/fr/diag-npc-visibility.md).

[Impact V214 (optionnel)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/dungeon-exit-npc.json).


## Graphe V215 : appels, appelants et impacts
[Graphe V215 : appels, appelants et impacts](../graph/dungeon-exit-npc.md) · [JSON](../graph/dungeon-exit-npc.json). 4 selected roots, 4/4 evidence positions mapped to a containing declaration. No runtime tests.

[Guide détaillé existant](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/fr/dungeon-exit-npc.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/fr/dungeon-exit-npc.md).

## Contrat de vérification
Ne pas supposer que le bug est causé par une référence. Ouvre le code du commit, vérifie les conditions et les données, puis propose une correction minimale et un test ciblé. Ne prétends pas avoir compilé ou exécuté sans résultat.
