# Archimonstre en donjon

Comparer roster sous-zone et composition des salles. RoomRoster filtre boss et quarry, pas les archimonstres des listes automatiques. Thin traite les groupes de base, pas nécessairement les salles recomposées. Koulosse : 808 contient 2442 (rare de 747). Préserver roster authored, respawn extérieur et groupes de quête.

Code source (chemin:ligne) (commit 41ae9815):
- Jondo.Unity.Server/Managers/MobSpawnManager.cs:1033 — `internal static List<int> RoomRoster(DungeonManager.Dungeon dungeon, long room, IReadOnlyList<int> subarea,`
- Jondo.Unity.Server/Managers/MobSpawnManager.cs:892 — `var roster = RoomRoster(dungeon, room, RosterOf(room), fallback, DungeonManager.IsBoss);`
- Jondo.Unity.Server/Managers/MobSpawnManager.cs:556 — `if (Archimonsters.Thin(mapId, mobId, ids, mayStand: keeps) != 0) archmonsters++;`
- Jondo.Unity.Server/Managers/Archimonsters.cs:56 — `public static bool Is(int monsterId)`

Tests candidats non exécutés:
- Jondo.Unity.Tests/World/DungeonRoomRosterTests.cs:47 — `public void A_written_roster_keeps_whoever_a_person_put_in_it()`

Données: content/world/dungeons.json; world.db: MapPositions, Subareas, MonsterTemplates.

Guide détaillé V212: [V212](../../topics/fr/diag-monster-spawn.md).

[Impact V214 (optionnel)](../../impact/topics/dungeon-archmonster.json).
