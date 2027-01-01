# Spell refused, wrong damage or effect

A spell cannot be cast, costs wrong AP or produces an unexpected effect.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Evidence to collect
- spellId, grade, class, caster, target/cell, AP/states/range, normal or critical, fight and profile.
- Determine whether request is refused, server state is wrong, or only displayed event differs.
## Diagnostic tree — check in this order
1. Trace GameNodeProxy → FightHandler.HandleLiveRequestAsync → CastAsync: check current fight, phase/turn, cast rules and cost. Do not disable guards to permit a spell.
2. If cast succeeds inspect SpellEffects.De/Criticos (grade and rows), SpellModifiers then EffectEngine. Distinguish erroneous spell data from a general rule affecting multiple spells.
3. If server HP, states or AP are correct but display differs, inspect CombatActions and wire message instead of the formula.
## Validation and invariants
- Valid/invalid casts, normal/critical, target/cell, AP and range; verify state and event.
- For a shared formula add a regression case for another spell using the effect.
## Documented precedent
SpellDamageOrderTests checks reduction and bonus ordering; SpellModifierTests covers AP modifiers and criticals.
## AI retrieval tools
```bash
python impact.py CastAsync --depth 2
python impact.py HandleLiveRequestAsync --depth 2
python impact.py SpellEffects --depth 2
python impact.py EffectEngine --depth 2
python impact.py SpellModifiers --depth 2
```
## Candidate tests, not run here
- `SpellDamageOrderTests` — `Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs:32`
- `SpellModifierTests` — `Jondo.Unity.Tests/Combat/SpellModifierTests.cs:111`
```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~SpellDamageOrderTests|FullyQualifiedName~SpellModifierTests"
```
## Related guides
- [Change a spell or effect](change-spell.md)
- [Action unresponsive or works only on one version](diag-protocol.md)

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
