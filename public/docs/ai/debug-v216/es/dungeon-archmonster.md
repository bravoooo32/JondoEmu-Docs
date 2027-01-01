# Archimonstruo en mazmorra

**dungeon-archmonster · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Comparar lista de subzona y composición. RoomRoster filtra jefes y objetivos, no archimonstruos de listas automáticas. Thin trata grupos base, no necesariamente salas recompuestas. Trankitronko: 808 incluye 2442 (raro de 747). Conservar listas manuales, respawn exterior y misiones.

Código fuente (ruta:línea) (commit 41ae9815):
- Jondo.Unity.Server/Managers/MobSpawnManager.cs:1033 — `internal static List<int> RoomRoster(DungeonManager.Dungeon dungeon, long room, IReadOnlyList<int> subarea,`
- Jondo.Unity.Server/Managers/MobSpawnManager.cs:892 — `var roster = RoomRoster(dungeon, room, RosterOf(room), fallback, DungeonManager.IsBoss);`
- Jondo.Unity.Server/Managers/MobSpawnManager.cs:556 — `if (Archimonsters.Thin(mapId, mobId, ids, mayStand: keeps) != 0) archmonsters++;`
- Jondo.Unity.Server/Managers/Archimonsters.cs:56 — `public static bool Is(int monsterId)`

Pruebas candidatas no ejecutadas:
- Jondo.Unity.Tests/World/DungeonRoomRosterTests.cs:47 — `public void A_written_roster_keeps_whoever_a_person_put_in_it()`

Datos: content/world/dungeons.json; world.db: MapPositions, Subareas, MonsterTemplates.

SQL V217: [Dungeons](../../sql-v217/tables/dungeons.md) · [MapPositions](../../sql-v217/tables/mappositions.md) · [Subareas](../../sql-v217/tables/subareas.md) · [MonsterTemplates](../../sql-v217/tables/monstertemplates.md)



Guía detallada V212: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/es/diag-monster-spawn.md).

[Impacto V214 (opcional)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/dungeon-archmonster.json).


## Grafo V215: llamadas, llamadores e impactos
[Grafo V215: llamadas, llamadores e impactos](../graph/dungeon-archmonster.md) · [JSON](../graph/dungeon-archmonster.json). 4 selected roots, 4/4 evidence positions mapped to a containing declaration. No runtime tests.

[Guía detallada existente](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/es/dungeon-archmonster.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/es/dungeon-archmonster.md).

## Contrato de verificación
No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.
