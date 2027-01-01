# Archmonster in dungeon

Compare subarea roster and dungeon composition. RoomRoster filters bosses and quarry, not archmonsters in inferred rosters. Thin handles base groups, not necessarily recomposed rooms. Koolich: 808 includes 2442 (rare of 747). Preserve authored rosters, wild respawn and quest groups.

Source (path:line) (commit 41ae9815):
- Jondo.Unity.Server/Managers/MobSpawnManager.cs:1033 — `internal static List<int> RoomRoster(DungeonManager.Dungeon dungeon, long room, IReadOnlyList<int> subarea,`
- Jondo.Unity.Server/Managers/MobSpawnManager.cs:892 — `var roster = RoomRoster(dungeon, room, RosterOf(room), fallback, DungeonManager.IsBoss);`
- Jondo.Unity.Server/Managers/MobSpawnManager.cs:556 — `if (Archimonsters.Thin(mapId, mobId, ids, mayStand: keeps) != 0) archmonsters++;`
- Jondo.Unity.Server/Managers/Archimonsters.cs:56 — `public static bool Is(int monsterId)`

Candidate tests not run:
- Jondo.Unity.Tests/World/DungeonRoomRosterTests.cs:47 — `public void A_written_roster_keeps_whoever_a_person_put_in_it()`

Data: content/world/dungeons.json; world.db: MapPositions, Subareas, MonsterTemplates.

V212 detailed guide: [V212](../../topics/en/diag-monster-spawn.md).

[V214 impact (optional)](../../impact/topics/dungeon-archmonster.json).
