# Sort refusé, dégâts ou effet incorrect

[Effects V218](../../effects-v218/index-fr.md) · [Créer un sort / mod](../../effects-v218/mod-fr.md)

**diag-spell · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## But
Un sort ne se lance pas, coûte le mauvais nombre de PA ou applique un effet différent de celui attendu.

## À recueillir
- spellId, grade, classe, lanceur, cible/cellule, PA/états/portée, normal ou critique, combat et profil.
- Relever si la requête est refusée, si l’état serveur est incorrect ou si seul l’événement affiché diffère.

## Diagnostic / chemin d’exécution
1. Suivre GameNodeProxy → FightHandler.HandleLiveRequestAsync → CastAsync : vérifier combat courant, phase/tour, règles de lancement et coût. Ne pas désactiver les validations pour faire passer un sort.
2. Si le lancement est correct, inspecter SpellEffects.De/Criticos (grade et lignes), SpellModifiers puis EffectEngine. Distinguer une donnée de sort fautive d’une règle générale qui affecte plusieurs sorts.
3. Si les PV, états ou PA serveur sont corrects mais l’écran diffère, inspecter CombatActions et le message réseau plutôt que la formule.

## Preuves du code source
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:1040](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L1040) — GameActionFightCastRequest
- [Jondo.Unity.Server/Handlers/FightHandler.cs:2159](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L2159) — HandleLiveRequestAsync
- [Jondo.Unity.Server/Handlers/FightHandler.cs:5817](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L5817) — CastAsync
- [Jondo.Unity.Server/Managers/SpellEffects.cs:520](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellEffects.cs#L520) — De(
- [Jondo.Unity.Server/Managers/SpellEffects.cs:523](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellEffects.cs#L523) — Criticos
- [Jondo.Unity.Server/Managers/EffectEngine.cs:3284](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EffectEngine.cs#L3284) — Resolver(
- [Jondo.Unity.Server/Managers/SpellModifiers.cs:40](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellModifiers.cs#L40) — SpellModifiers
- [Jondo.Unity.Server/Network/CombatActions.cs:7](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/CombatActions.cs#L7) — CombatActions

## Données et stockage
—


## Tests candidats (non exécutés)
- [Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs#L32) — The_flat_reduction
- [Jondo.Unity.Tests/Combat/SpellModifierTests.cs:111](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/SpellModifierTests.cs#L111) — The_AP_cost

## Limites / invariants
- Cas valide/invalide, normal/critique, cible/cellule, PA et portée ; vérifier état du serveur et événement.
- Pour une formule partagée, ajouter un cas de non-régression sur un autre sort utilisant le même effet.
SpellDamageOrderTests vérifie l’ordre des réductions et des bonus ; SpellModifierTests couvre notamment les modificateurs de PA et les critiques.

## Graphe V215 : appels, appelants et impacts
[Graphe V215 : appels, appelants et impacts](../graph/diag-spell.md) · [JSON](../graph/diag-spell.json). 6 selected roots, 6/8 evidence positions mapped to a containing declaration. No runtime tests.

[Guide détaillé existant](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/fr/diag-spell.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/fr/diag-spell.md).

## Contrat de vérification
Ne pas supposer que le bug est causé par une référence. Ouvre le code du commit, vérifie les conditions et les données, puis propose une correction minimale et un test ciblé. Ne prétends pas avoir compilé ou exécuté sans résultat.
