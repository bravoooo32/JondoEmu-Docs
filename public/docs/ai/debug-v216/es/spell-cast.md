# Hechizo rechazado / daño erróneo

[Effects V218](../../effects-v218/index-es.md) · [Crear un hechizo / mod](../../effects-v218/mod-es.md)

**spell-cast · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Registrar spellId, grado, celda, PA, alcance, estado y perfil. CastAsync valida turno, reglas, coste; después SpellEffects, SpellModifiers, EffectEngine. Si sólo falla vista, revisar CombatActions. Mantener validación.

Código fuente (ruta:línea) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/FightHandler.cs:5817 — `internal static async Task CastAsync(NetworkStream stream, FightInstance fight, int cell, int spell,`
- Jondo.Unity.Server/Managers/SpellEffects.cs:520 — `public static IReadOnlyList<SpellEffect> De(int hechizo, int grado)`
- Jondo.Unity.Server/Managers/SpellModifiers.cs:40 — `public static class SpellModifiers`
- Jondo.Unity.Server/Managers/EffectEngine.cs:3284 — `public static List<Outcome> Resolver(FightInstance combate, Fighter quienLanza,`

Pruebas candidatas no ejecutadas:
- Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs:32 — `public void The_flat_reduction_goes_before_the_percentage()`

Datos: world.db: SpellLevels, Spells.

SQL V217: [SpellLevels](../../sql-v217/tables/spelllevels.md) · [Spells](../../sql-v217/tables/spells.md)



Guía detallada V212: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/es/diag-spell.md).

[Impacto V214 (opcional)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/spell-cast.json).


## Grafo V215: llamadas, llamadores e impactos
[Grafo V215: llamadas, llamadores e impactos](../graph/spell-cast.md) · [JSON](../graph/spell-cast.json). 3 selected roots, 3/3 evidence positions mapped to a containing declaration. No runtime tests.

[Guía detallada existente](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/es/spell-cast.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/es/spell-cast.md).

## Contrato de verificación
No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.
