# Spell rejected / wrong damage

Record spellId, grade, cell, AP, range, state and profile. CastAsync checks turn, rules, cost; then SpellEffects, SpellModifiers, EffectEngine. If only display is wrong inspect CombatActions. Keep validation.

Source (path:line) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/FightHandler.cs:5817 — `internal static async Task CastAsync(NetworkStream stream, FightInstance fight, int cell, int spell,`
- Jondo.Unity.Server/Managers/SpellEffects.cs:520 — `public static IReadOnlyList<SpellEffect> De(int hechizo, int grado)`
- Jondo.Unity.Server/Managers/SpellModifiers.cs:40 — `public static class SpellModifiers`
- Jondo.Unity.Server/Managers/EffectEngine.cs:3284 — `public static List<Outcome> Resolver(FightInstance combate, Fighter quienLanza,`

Candidate tests not run:
- Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs:32 — `public void The_flat_reduction_goes_before_the_percentage()`

Data: world.db: SpellLevels, Spells.

V212 detailed guide: [V212](../../topics/en/diag-spell.md).

[V214 impact (optional)](../../impact/topics/spell-cast.json).
