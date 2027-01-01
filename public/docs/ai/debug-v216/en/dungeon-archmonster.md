# Archmonster in dungeon

**dungeon-archmonster · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Compare subarea roster and dungeon composition. RoomRoster filters bosses and quarry, not archmonsters in inferred rosters. Thin handles base groups, not necessarily recomposed rooms. Koolich: 808 includes 2442 (rare of 747). Preserve authored rosters, wild respawn and quest groups.

Source (path:line) (commit 41ae9815):
- Jondo.Unity.Server/Managers/MobSpawnManager.cs:1033 — `internal static List<int> RoomRoster(DungeonManager.Dungeon dungeon, long room, IReadOnlyList<int> subarea,`
- Jondo.Unity.Server/Managers/MobSpawnManager.cs:892 — `var roster = RoomRoster(dungeon, room, RosterOf(room), fallback, DungeonManager.IsBoss);`
- Jondo.Unity.Server/Managers/MobSpawnManager.cs:556 — `if (Archimonsters.Thin(mapId, mobId, ids, mayStand: keeps) != 0) archmonsters++;`
- Jondo.Unity.Server/Managers/Archimonsters.cs:56 — `public static bool Is(int monsterId)`

Candidate tests not run:
- Jondo.Unity.Tests/World/DungeonRoomRosterTests.cs:47 — `public void A_written_roster_keeps_whoever_a_person_put_in_it()`

Data: content/world/dungeons.json; world.db: MapPositions, Subareas, MonsterTemplates.

SQL V217: [Dungeons](../../sql-v217/tables/dungeons.md) · [MapPositions](../../sql-v217/tables/mappositions.md) · [Subareas](../../sql-v217/tables/subareas.md) · [MonsterTemplates](../../sql-v217/tables/monstertemplates.md)



V212 detailed guide: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/en/diag-monster-spawn.md).

[V214 impact (optional)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/dungeon-archmonster.json).


## V215 graph: calls, callers and impacts
[V215 graph: calls, callers and impacts](../graph/dungeon-archmonster.md) · [JSON](../graph/dungeon-archmonster.json). 4 selected roots, 4/4 evidence positions mapped to a containing declaration. No runtime tests.

[Existing detailed guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/en/dungeon-archmonster.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/en/dungeon-archmonster.md).

## Verification contract
Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
