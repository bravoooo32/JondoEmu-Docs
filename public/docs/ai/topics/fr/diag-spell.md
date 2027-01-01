# Sort refusé, dégâts ou effet incorrect

Un sort ne se lance pas, coûte le mauvais nombre de PA ou applique un effet différent de celui attendu.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Informations à relever
- spellId, grade, classe, lanceur, cible/cellule, PA/états/portée, normal ou critique, combat et profil.
- Relever si la requête est refusée, si l’état serveur est incorrect ou si seul l’événement affiché diffère.
## Arbre de diagnostic — vérifier dans cet ordre
1. Suivre GameNodeProxy → FightHandler.HandleLiveRequestAsync → CastAsync : vérifier combat courant, phase/tour, règles de lancement et coût. Ne pas désactiver les validations pour faire passer un sort.
2. Si le lancement est correct, inspecter SpellEffects.De/Criticos (grade et lignes), SpellModifiers puis EffectEngine. Distinguer une donnée de sort fautive d’une règle générale qui affecte plusieurs sorts.
3. Si les PV, états ou PA serveur sont corrects mais l’écran diffère, inspecter CombatActions et le message réseau plutôt que la formule.
## Validation et invariants
- Cas valide/invalide, normal/critique, cible/cellule, PA et portée ; vérifier état du serveur et événement.
- Pour une formule partagée, ajouter un cas de non-régression sur un autre sort utilisant le même effet.
## Précédent documenté
SpellDamageOrderTests vérifie l’ordre des réductions et des bonus ; SpellModifierTests couvre notamment les modificateurs de PA et les critiques.
## Outils de recherche pour l’IA
```bash
python impact.py CastAsync --depth 2
python impact.py HandleLiveRequestAsync --depth 2
python impact.py SpellEffects --depth 2
python impact.py EffectEngine --depth 2
python impact.py SpellModifiers --depth 2
```
## Tests candidats, non exécutés ici
- `SpellDamageOrderTests` — `Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs:32`
- `SpellModifierTests` — `Jondo.Unity.Tests/Combat/SpellModifierTests.cs:111`
```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~SpellDamageOrderTests|FullyQualifiedName~SpellModifierTests"
```
## Guides associés
- [Modifier un sort ou un effet](change-spell.md)
- [Action qui ne répond pas ou fonctionne uniquement sur une version](diag-protocol.md)

## Pinned sources
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:1040](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L1040)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:2159](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L2159)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:5817](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L5817)
- [Jondo.Unity.Server/Managers/SpellEffects.cs:520](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellEffects.cs#L520)
- [Jondo.Unity.Server/Managers/SpellEffects.cs:523](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellEffects.cs#L523)
- [Jondo.Unity.Server/Managers/EffectEngine.cs:3284](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EffectEngine.cs#L3284)
- [Jondo.Unity.Server/Managers/SpellModifiers.cs:40](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellModifiers.cs#L40)
- [Jondo.Unity.Server/Network/CombatActions.cs:7](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/CombatActions.cs#L7)
- [Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs#L32)
- [Jondo.Unity.Tests/Combat/SpellModifierTests.cs:111](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/SpellModifierTests.cs#L111)
