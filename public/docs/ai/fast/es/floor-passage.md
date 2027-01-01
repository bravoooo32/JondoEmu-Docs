# Paso de suelo / rejilla

Registrar mapa, celda final y perfil. El paso se activa al detenerse con confirmación, no al cruzarlo. Revisar contenido, grafo, conflictos y llegada. Bworks: 104599041:372→104599043:325 en el grafo; 325 no transitable, 326 vecina. No inventar un interactivo.

Código fuente (ruta:línea) (commit 41ae9815):
- Jondo.Unity.Server/Managers/TeleportManager.cs:808 — `private static void AddFloorPassages(Dictionary<(long, int), InteractiveTeleport> byCell)`
- Jondo.Unity.Server/Managers/TeleportManager.cs:190 — `public static bool TryGetCellTrigger(long mapId, int cellId, out InteractiveTeleport route)`
- Jondo.Unity.Server/Handlers/WorldMoveHandler.cs:256 — `private static async Task CompleteMovementAsync(GameSession session, NetworkStream? stream)`

Pruebas candidatas no ejecutadas:
- Jondo.Unity.Tests/World/BworkDungeonTests.cs:84 — `public void The_grille_drops_to_the_pit_the_ladder_climbs_back_and_the_door_leads_on()`

Datos: content/interactives/floor_passages.json; datos/floor_passages_worldgraph_2.73.json; datos/map_walkable_cells.json.

Guía detallada V212: [V212](../../topics/es/debug-world.md).

[Impacto V214 (opcional)](../../impact/topics/floor-passage.json).
