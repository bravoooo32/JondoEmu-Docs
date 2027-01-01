# Change a spell or effect

[Effects V218](../../effects-v218/index-en.md) · [Create a spell / mod](../../effects-v218/mod-en.md)

Combat entry, validation, effect data, resolution and events.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Execution path
GameNodeProxy forwards GameActionFightCastRequest to FightHandler.HandleLiveRequestAsync. Entity-targeted casts locate a live target cell; CastAsync gets cell and spell ID. SpellEffects.De/Criticos supply effect rows; EffectEngine interprets effects; CombatActions builds network events.

## Where to change
For a specific spell locate ID, grade and EffectId in data and its test. Change generic EffectEngine rules only if all consumers should change. Verify delayed effects, triggers, criticals and application order.

## Diagnosis and invariants
Test cost, invalid target/cell, normal/critical effect, delayed trigger if applicable and consistency of fight state and events. Do not repair only displayed damage if actual HP is wrong.

## Tests to run
SpellDamageOrderTests, SpellGlyphTests, SpellModifierTests and class/spell-specific tests.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~SpellDamageOrderTests|FullyQualifiedName~SpellGlyphTests|FullyQualifiedName~SpellModifierTests"
```

Suggested command; not run here.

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
