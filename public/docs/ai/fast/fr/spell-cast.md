# Sort refusé / dégâts incorrects

Relever spellId, grade, cellule, PA, portée, état et profil. CastAsync vérifie tour, règles et coût; puis SpellEffects, SpellModifiers, EffectEngine. Si seul affichage faux, voir CombatActions. Ne pas désactiver validation.

Code source (chemin:ligne) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/FightHandler.cs:5817 — `internal static async Task CastAsync(NetworkStream stream, FightInstance fight, int cell, int spell,`
- Jondo.Unity.Server/Managers/SpellEffects.cs:520 — `public static IReadOnlyList<SpellEffect> De(int hechizo, int grado)`
- Jondo.Unity.Server/Managers/SpellModifiers.cs:40 — `public static class SpellModifiers`
- Jondo.Unity.Server/Managers/EffectEngine.cs:3284 — `public static List<Outcome> Resolver(FightInstance combate, Fighter quienLanza,`

Tests candidats non exécutés:
- Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs:32 — `public void The_flat_reduction_goes_before_the_percentage()`

Données: world.db: SpellLevels, Spells.

Guide détaillé V212: [V212](../../topics/fr/diag-spell.md).

[Impact V214 (optionnel)](../../impact/topics/spell-cast.json).
