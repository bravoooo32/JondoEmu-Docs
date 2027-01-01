# Passage au sol / grille

Relever map/cellule finale/profil. Un passage au sol se déclenche à l’arrêt confirmé, non au simple franchissement. Vérifier contenu authored, fallback graphe, conflits et cellule de destination. Cas Bworks : 104599041:372→104599043:325 dans le graphe; 325 non marchable, 326 voisine. Ne pas inventer un élément cliquable.

Code source (chemin:ligne) (commit 41ae9815):
- Jondo.Unity.Server/Managers/TeleportManager.cs:808 — `private static void AddFloorPassages(Dictionary<(long, int), InteractiveTeleport> byCell)`
- Jondo.Unity.Server/Managers/TeleportManager.cs:190 — `public static bool TryGetCellTrigger(long mapId, int cellId, out InteractiveTeleport route)`
- Jondo.Unity.Server/Handlers/WorldMoveHandler.cs:256 — `private static async Task CompleteMovementAsync(GameSession session, NetworkStream? stream)`

Tests candidats non exécutés:
- Jondo.Unity.Tests/World/BworkDungeonTests.cs:84 — `public void The_grille_drops_to_the_pit_the_ladder_climbs_back_and_the_door_leads_on()`

Données: content/interactives/floor_passages.json; datos/floor_passages_worldgraph_2.73.json; datos/map_walkable_cells.json.

Guide détaillé V212: [V212](../../topics/fr/debug-world.md).

[Impact V214 (optionnel)](../../impact/topics/floor-passage.json).
