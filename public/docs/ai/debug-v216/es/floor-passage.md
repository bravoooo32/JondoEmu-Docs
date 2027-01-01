# Paso de suelo / rejilla

**floor-passage · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Registrar mapa, celda final y perfil. El paso se activa al detenerse con confirmación, no al cruzarlo. Revisar contenido, grafo, conflictos y llegada. Bworks: 104599041:372→104599043:325 en el grafo; 325 no transitable, 326 vecina. No inventar un interactivo.

Código fuente (ruta:línea) (commit 41ae9815):
- Jondo.Unity.Server/Managers/TeleportManager.cs:808 — `private static void AddFloorPassages(Dictionary<(long, int), InteractiveTeleport> byCell)`
- Jondo.Unity.Server/Managers/TeleportManager.cs:190 — `public static bool TryGetCellTrigger(long mapId, int cellId, out InteractiveTeleport route)`
- Jondo.Unity.Server/Handlers/WorldMoveHandler.cs:256 — `private static async Task CompleteMovementAsync(GameSession session, NetworkStream? stream)`

Pruebas candidatas no ejecutadas:
- Jondo.Unity.Tests/World/BworkDungeonTests.cs:84 — `public void The_grille_drops_to_the_pit_the_ladder_climbs_back_and_the_door_leads_on()`

Datos: content/interactives/floor_passages.json; datos/floor_passages_worldgraph_2.73.json; datos/map_walkable_cells.json.

Guía detallada V212: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/es/debug-world.md).

[Impacto V214 (opcional)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/floor-passage.json).


## Grafo V215: llamadas, llamadores e impactos
[Grafo V215: llamadas, llamadores e impactos](../graph/floor-passage.md) · [JSON](../graph/floor-passage.json). 3 selected roots, 3/3 evidence positions mapped to a containing declaration. No runtime tests.

[Guía detallada existente](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/es/floor-passage.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/es/floor-passage.md).

## Contrato de verificación
No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.
