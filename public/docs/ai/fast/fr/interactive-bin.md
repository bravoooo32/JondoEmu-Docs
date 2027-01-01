# Poubelle / objet non cliquable

Relever mapId, elementId, gfx, compétence et profil. Vérifier liste Bins, registre, snapshot puis dispatch. Poubelle : type 105, skill 153 en 3.6; OpenAsync neutre en 3.8, type Trashbin absent. Pour un autre objet, identifier son action dans le registre avant toute modification. Ne pas généraliser un graphisme non vérifié.

Code source (chemin:ligne) (commit 41ae9815):
- Jondo.Unity.Server/Managers/Bins.cs:41 — `private static readonly HashSet<int> Graphics = new() { 8438, 46529, 63081, 260022, 29506 };`
- Jondo.Unity.Server/Managers/InteractiveRegistry.cs:379 — `Register(mapId, element, Bins.Type, InteractiveActionKind.Bin, Bins.UseSkill);`
- Jondo.Unity.Server/Handlers/InteractiveActionHandler.cs:452 — `case InteractiveActionKind.Bin:`
- Jondo.Unity.Server/Handlers/BinHandler.cs:33 — `public static Task OpenAsync(GameSession session, int elementId, int skillId) => Task.CompletedTask;`

Tests candidats non exécutés:
- Jondo.Unity.Tests/Economy/StorageTests.cs:355 — `public async Task A_bin_is_public_and_gives_one_unit_per_minus_one()`

Données: datos/interactive_elements.json; datos/tipos_interactivos_3.6.10.10.json; world.db: StorageItems.

Guide détaillé V212: [V212](../../topics/fr/debug-world.md).

[Impact V214 (optionnel)](../../impact/topics/interactive-bin.json).
