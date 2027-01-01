# Sort refusé / dégâts incorrects

[Effects V218](../../effects-v218/index-fr.md) · [Créer un sort / mod](../../effects-v218/mod-fr.md)

**spell-cast · V216 · 41ae9815** — static documentation; default / Debug / Linux.


Relever spellId, grade, cellule, PA, portée, état et profil. CastAsync vérifie tour, règles et coût; puis SpellEffects, SpellModifiers, EffectEngine. Si seul affichage faux, voir CombatActions. Ne pas désactiver validation.

Code source (chemin:ligne) (commit 41ae9815):
- Jondo.Unity.Server/Handlers/FightHandler.cs:5817 — `internal static async Task CastAsync(NetworkStream stream, FightInstance fight, int cell, int spell,`
- Jondo.Unity.Server/Managers/SpellEffects.cs:520 — `public static IReadOnlyList<SpellEffect> De(int hechizo, int grado)`
- Jondo.Unity.Server/Managers/SpellModifiers.cs:40 — `public static class SpellModifiers`
- Jondo.Unity.Server/Managers/EffectEngine.cs:3284 — `public static List<Outcome> Resolver(FightInstance combate, Fighter quienLanza,`

Tests candidats non exécutés:
- Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs:32 — `public void The_flat_reduction_goes_before_the_percentage()`

Données: world.db: SpellLevels, Spells.

SQL V217: [SpellLevels](../../sql-v217/tables/spelllevels.md) · [Spells](../../sql-v217/tables/spells.md)



Guide détaillé V212: [V212](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/fr/diag-spell.md).

[Impact V214 (optionnel)](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/impact/topics/spell-cast.json).


## Graphe V215 : appels, appelants et impacts
[Graphe V215 : appels, appelants et impacts](../graph/spell-cast.md) · [JSON](../graph/spell-cast.json). 3 selected roots, 3/3 evidence positions mapped to a containing declaration. No runtime tests.

[Guide détaillé existant](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/fast/fr/spell-cast.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/fast/fr/spell-cast.md).

## Contrat de vérification
Ne pas supposer que le bug est causé par une référence. Ouvre le code du commit, vérifie les conditions et les données, puis propose une correction minimale et un test ciblé. Ne prétends pas avoir compilé ou exécuté sans résultat.
