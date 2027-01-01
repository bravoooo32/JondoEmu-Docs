# Archimonstruo en mazmorra

Comparar lista de subzona y composición. RoomRoster filtra jefes y objetivos, no archimonstruos de listas automáticas. Thin trata grupos base, no necesariamente salas recompuestas. Trankitronko: 808 incluye 2442 (raro de 747). Conservar listas manuales, respawn exterior y misiones.

Código fuente (ruta:línea) (commit 41ae9815):
- Jondo.Unity.Server/Managers/MobSpawnManager.cs:1033 — `internal static List<int> RoomRoster(DungeonManager.Dungeon dungeon, long room, IReadOnlyList<int> subarea,`
- Jondo.Unity.Server/Managers/MobSpawnManager.cs:892 — `var roster = RoomRoster(dungeon, room, RosterOf(room), fallback, DungeonManager.IsBoss);`
- Jondo.Unity.Server/Managers/MobSpawnManager.cs:556 — `if (Archimonsters.Thin(mapId, mobId, ids, mayStand: keeps) != 0) archmonsters++;`
- Jondo.Unity.Server/Managers/Archimonsters.cs:56 — `public static bool Is(int monsterId)`

Pruebas candidatas no ejecutadas:
- Jondo.Unity.Tests/World/DungeonRoomRosterTests.cs:47 — `public void A_written_roster_keeps_whoever_a_person_put_in_it()`

Datos: content/world/dungeons.json; world.db: MapPositions, Subareas, MonsterTemplates.

Guía detallada V212: [V212](../../topics/es/diag-monster-spawn.md).

[Impacto V214 (opcional)](../../impact/topics/dungeon-archmonster.json).
