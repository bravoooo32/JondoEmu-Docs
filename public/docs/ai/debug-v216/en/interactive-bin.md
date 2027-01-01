# Bin / unclickable object

**interactive-bin · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Record mapId, elementId, gfx, skill and profile. Check Bins list, registry, snapshot then dispatch. Bin: type 105, skill 153 in 3.6; OpenAsync no-op in 3.8, Trashbin type absent. For other objects, identify the action in the registry first. Do not globally enable an unverified graphic.

Source (path:line) (commit 41ae9815):
- Jondo.Unity.Server/Managers/Bins.cs:41 — `private static readonly HashSet<int> Graphics = new() { 8438, 46529, 63081, 260022, 29506 };`
- Jondo.Unity.Server/Managers/InteractiveRegistry.cs:379 — `Register(mapId, element, Bins.Type, InteractiveActionKind.Bin, Bins.UseSkill);`
- Jondo.Unity.Server/Handlers/InteractiveActionHandler.cs:452 — `case InteractiveActionKind.Bin:`
- Jondo.Unity.Server/Handlers/BinHandler.cs:33 — `public static Task OpenAsync(GameSession session, int elementId, int skillId) => Task.CompletedTask;`

Candidate tests not run:
- Jondo.Unity.Tests/Economy/StorageTests.cs:355 — `public async Task A_bin_is_public_and_gives_one_unit_per_minus_one()`

Data: datos/interactive_elements.json; datos/tipos_interactivos_3.6.10.10.json; world.db: StorageItems.

SQL V217: [StorageItems](../../sql-v217/tables/storageitems.md)



V212 detailed guide: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/en/debug-world.md).

[V214 impact (optional)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/interactive-bin.json).


## V215 graph: calls, callers and impacts
[V215 graph: calls, callers and impacts](../graph/interactive-bin.md) · [JSON](../graph/interactive-bin.json). 3 selected roots, 3/3 evidence positions mapped to a containing declaration. No runtime tests.

[Existing detailed guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/en/interactive-bin.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/en/interactive-bin.md).

## Verification contract
Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
