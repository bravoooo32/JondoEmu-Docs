# Bin / unclickable object

Record mapId, elementId, gfx, skill and profile. Check Bins list, registry, snapshot then dispatch. Bin: type 105, skill 153 in 3.6; OpenAsync no-op in 3.8, Trashbin type absent. For other objects, identify the action in the registry first. Do not globally enable an unverified graphic.

Source (path:line) (commit 41ae9815):
- Jondo.Unity.Server/Managers/Bins.cs:41 — `private static readonly HashSet<int> Graphics = new() { 8438, 46529, 63081, 260022, 29506 };`
- Jondo.Unity.Server/Managers/InteractiveRegistry.cs:379 — `Register(mapId, element, Bins.Type, InteractiveActionKind.Bin, Bins.UseSkill);`
- Jondo.Unity.Server/Handlers/InteractiveActionHandler.cs:452 — `case InteractiveActionKind.Bin:`
- Jondo.Unity.Server/Handlers/BinHandler.cs:33 — `public static Task OpenAsync(GameSession session, int elementId, int skillId) => Task.CompletedTask;`

Candidate tests not run:
- Jondo.Unity.Tests/Economy/StorageTests.cs:355 — `public async Task A_bin_is_public_and_gives_one_unit_per_minus_one()`

Data: datos/interactive_elements.json; datos/tipos_interactivos_3.6.10.10.json; world.db: StorageItems.

V212 detailed guide: [V212](../../topics/en/debug-world.md).

[V214 impact (optional)](../../impact/topics/interactive-bin.json).
