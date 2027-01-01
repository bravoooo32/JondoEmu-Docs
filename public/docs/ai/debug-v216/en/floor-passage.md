# Floor passage / grate

**floor-passage · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Record map, final cell and profile. Floor passages fire on confirmed stop, not merely crossing. Check authored routes, graph fallback, conflicts and landing cell. Bworks: 104599041:372→104599043:325 in graph; 325 unwalkable, nearby 326. Do not invent a clickable element.

Source (path:line) (commit 41ae9815):
- Jondo.Unity.Server/Managers/TeleportManager.cs:808 — `private static void AddFloorPassages(Dictionary<(long, int), InteractiveTeleport> byCell)`
- Jondo.Unity.Server/Managers/TeleportManager.cs:190 — `public static bool TryGetCellTrigger(long mapId, int cellId, out InteractiveTeleport route)`
- Jondo.Unity.Server/Handlers/WorldMoveHandler.cs:256 — `private static async Task CompleteMovementAsync(GameSession session, NetworkStream? stream)`

Candidate tests not run:
- Jondo.Unity.Tests/World/BworkDungeonTests.cs:84 — `public void The_grille_drops_to_the_pit_the_ladder_climbs_back_and_the_door_leads_on()`

Data: content/interactives/floor_passages.json; datos/floor_passages_worldgraph_2.73.json; datos/map_walkable_cells.json.

V212 detailed guide: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/en/debug-world.md).

[V214 impact (optional)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/floor-passage.json).


## V215 graph: calls, callers and impacts
[V215 graph: calls, callers and impacts](../graph/floor-passage.md) · [JSON](../graph/floor-passage.json). 3 selected roots, 3/3 evidence positions mapped to a containing declaration. No runtime tests.

[Existing detailed guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/en/floor-passage.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/en/floor-passage.md).

## Verification contract
Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
