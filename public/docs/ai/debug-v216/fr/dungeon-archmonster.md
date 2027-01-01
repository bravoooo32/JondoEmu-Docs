# Archimonstre en donjon

**dungeon-archmonster · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Comparer roster sous-zone et composition des salles. RoomRoster filtre boss et quarry, pas les archimonstres des listes automatiques. Thin traite les groupes de base, pas nécessairement les salles recomposées. Koulosse : 808 contient 2442 (rare de 747). Préserver roster authored, respawn extérieur et groupes de quête.

Code source (chemin:ligne) (commit 41ae9815):
- Jondo.Unity.Server/Managers/MobSpawnManager.cs:1033 — `internal static List<int> RoomRoster(DungeonManager.Dungeon dungeon, long room, IReadOnlyList<int> subarea,`
- Jondo.Unity.Server/Managers/MobSpawnManager.cs:892 — `var roster = RoomRoster(dungeon, room, RosterOf(room), fallback, DungeonManager.IsBoss);`
- Jondo.Unity.Server/Managers/MobSpawnManager.cs:556 — `if (Archimonsters.Thin(mapId, mobId, ids, mayStand: keeps) != 0) archmonsters++;`
- Jondo.Unity.Server/Managers/Archimonsters.cs:56 — `public static bool Is(int monsterId)`

Tests candidats non exécutés:
- Jondo.Unity.Tests/World/DungeonRoomRosterTests.cs:47 — `public void A_written_roster_keeps_whoever_a_person_put_in_it()`

Données: content/world/dungeons.json; world.db: MapPositions, Subareas, MonsterTemplates.

SQL V217: [Dungeons](../../sql-v217/tables/dungeons.md) · [MapPositions](../../sql-v217/tables/mappositions.md) · [Subareas](../../sql-v217/tables/subareas.md) · [MonsterTemplates](../../sql-v217/tables/monstertemplates.md)



Guide détaillé V212: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/fr/diag-monster-spawn.md).

[Impact V214 (optionnel)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/dungeon-archmonster.json).


## Graphe V215 : appels, appelants et impacts
[Graphe V215 : appels, appelants et impacts](../graph/dungeon-archmonster.md) · [JSON](../graph/dungeon-archmonster.json). 4 selected roots, 4/4 evidence positions mapped to a containing declaration. No runtime tests.

[Guide détaillé existant](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/fr/dungeon-archmonster.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/fr/dungeon-archmonster.md).

## Contrat de vérification
Ne pas supposer que le bug est causé par une référence. Ouvre le code du commit, vérifie les conditions et les données, puis propose une correction minimale et un test ciblé. Ne prétends pas avoir compilé ou exécuté sans résultat.
