# Spell rejected / wrong damage

[Effects V218](../../effects-v218/index-en.md) · [Create a spell / mod](../../effects-v218/mod-en.md)

**spell-cast · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Record spellId, grade, cell, AP, range, state and profile. CastAsync checks turn, rules, cost; then SpellEffects, SpellModifiers, EffectEngine. If only display is wrong inspect CombatActions. Keep validation.

Source (path:line) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/FightHandler.cs:5817 — `internal static async Task CastAsync(NetworkStream stream, FightInstance fight, int cell, int spell,`
- Jondo.Unity.Server/Managers/SpellEffects.cs:520 — `public static IReadOnlyList<SpellEffect> De(int hechizo, int grado)`
- Jondo.Unity.Server/Managers/SpellModifiers.cs:40 — `public static class SpellModifiers`
- Jondo.Unity.Server/Managers/EffectEngine.cs:3284 — `public static List<Outcome> Resolver(FightInstance combate, Fighter quienLanza,`

Candidate tests not run:
- Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs:32 — `public void The_flat_reduction_goes_before_the_percentage()`

Data: world.db: SpellLevels, Spells.

SQL V217: [SpellLevels](../../sql-v217/tables/spelllevels.md) · [Spells](../../sql-v217/tables/spells.md)



V212 detailed guide: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/en/diag-spell.md).

[V214 impact (optional)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/spell-cast.json).


## V215 graph: calls, callers and impacts
[V215 graph: calls, callers and impacts](../graph/spell-cast.md) · [JSON](../graph/spell-cast.json). 3 selected roots, 3/3 evidence positions mapped to a containing declaration. No runtime tests.

[Existing detailed guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/en/spell-cast.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/en/spell-cast.md).

## Verification contract
Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
