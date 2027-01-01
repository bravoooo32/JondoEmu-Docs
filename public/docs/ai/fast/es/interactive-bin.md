# Papelera / objeto no interactivo

Registrar mapId, elementId, gfx, habilidad y perfil. Revisar lista Bins, registro, snapshot y dispatch. Papelera: tipo 105, habilidad 153 en 3.6; OpenAsync sin efecto en 3.8, sin tipo Trashbin. Para otros objetos, identificar su acción en el registro. No activar globalmente un gráfico no verificado.

Código fuente (ruta:línea) (commit 41ae9815):
- Jondo.Unity.Server/Managers/Bins.cs:41 — `private static readonly HashSet<int> Graphics = new() { 8438, 46529, 63081, 260022, 29506 };`
- Jondo.Unity.Server/Managers/InteractiveRegistry.cs:379 — `Register(mapId, element, Bins.Type, InteractiveActionKind.Bin, Bins.UseSkill);`
- Jondo.Unity.Server/Handlers/InteractiveActionHandler.cs:452 — `case InteractiveActionKind.Bin:`
- Jondo.Unity.Server/Handlers/BinHandler.cs:33 — `public static Task OpenAsync(GameSession session, int elementId, int skillId) => Task.CompletedTask;`

Pruebas candidatas no ejecutadas:
- Jondo.Unity.Tests/Economy/StorageTests.cs:355 — `public async Task A_bin_is_public_and_gives_one_unit_per_minus_one()`

Datos: datos/interactive_elements.json; datos/tipos_interactivos_3.6.10.10.json; world.db: StorageItems.

Guía detallada V212: [V212](../../topics/es/debug-world.md).

[Impacto V214 (opcional)](../../impact/topics/interactive-bin.json).
