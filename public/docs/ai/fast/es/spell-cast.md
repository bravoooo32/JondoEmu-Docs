# Hechizo rechazado / daño erróneo

Registrar spellId, grado, celda, PA, alcance, estado y perfil. CastAsync valida turno, reglas, coste; después SpellEffects, SpellModifiers, EffectEngine. Si sólo falla vista, revisar CombatActions. Mantener validación.

Código fuente (ruta:línea) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/FightHandler.cs:5817 — `internal static async Task CastAsync(NetworkStream stream, FightInstance fight, int cell, int spell,`
- Jondo.Unity.Server/Managers/SpellEffects.cs:520 — `public static IReadOnlyList<SpellEffect> De(int hechizo, int grado)`
- Jondo.Unity.Server/Managers/SpellModifiers.cs:40 — `public static class SpellModifiers`
- Jondo.Unity.Server/Managers/EffectEngine.cs:3284 — `public static List<Outcome> Resolver(FightInstance combate, Fighter quienLanza,`

Pruebas candidatas no ejecutadas:
- Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs:32 — `public void The_flat_reduction_goes_before_the_percentage()`

Datos: world.db: SpellLevels, Spells.

Guía detallada V212: [V212](../../topics/es/diag-spell.md).

[Impacto V214 (opcional)](../../impact/topics/spell-cast.json).
