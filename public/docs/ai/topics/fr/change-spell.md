# Modifier un sort ou un effet

[Effects V218](../../effects-v218/index-fr.md) · [Créer un sort / mod](../../effects-v218/mod-fr.md)

Entrée de combat, validation, données d’effet, résolution et événements.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chemin d’exécution
GameNodeProxy transmet GameActionFightCastRequest à FightHandler.HandleLiveRequestAsync. La version ciblant une entité résout sa cellule si elle est vivante ; CastAsync reçoit cellule et ID de sort. SpellEffects.De/Criticos fournissent les lignes d’effet, tandis que EffectEngine interprète les effets ; CombatActions construit des événements réseau.

## Où modifier
Si le bug concerne un sort précis, rechercher son ID, grade et EffectId dans les données et le test correspondant. Ne modifier la règle générique d’EffectEngine que si tous ses utilisateurs doivent changer. Vérifier les effets différés, déclencheurs, critiques et ordre d’application.

## Diagnostic et invariants
Tester coût, cible/cellule invalide, effet normal/critique, déclenchement différé si applicable et cohérence entre état du combat et événements. Ne pas réparer seulement l’affichage d’un dégât si les points de vie réels sont faux.

## Tests à exécuter
SpellDamageOrderTests, SpellGlyphTests, SpellModifierTests et tests propres à la classe/sort.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~SpellDamageOrderTests|FullyQualifiedName~SpellGlyphTests|FullyQualifiedName~SpellModifierTests"
```

Commande proposée ; non exécutée ici.

## Pinned sources
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:1040](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L1040)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:2159](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L2159)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:5817](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L5817)
- [Jondo.Unity.Server/Managers/SpellEffects.cs:520](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellEffects.cs#L520)
- [Jondo.Unity.Server/Managers/EffectEngine.cs:492](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EffectEngine.cs#L492)
- [Jondo.Unity.Server/Network/CombatActions.cs:9](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/CombatActions.cs#L9)
- [Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs#L1)
- [Jondo.Unity.Tests/Combat/SpellGlyphTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/SpellGlyphTests.cs#L1)
- [Jondo.Unity.Tests/Combat/SpellModifierTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/SpellModifierTests.cs#L1)
