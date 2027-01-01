# Spell refused, wrong damage or effect

[Effects V218](../../effects-v218/index-en.md) · [Create a spell / mod](../../effects-v218/mod-en.md)

**diag-spell · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Purpose
A spell cannot be cast, costs wrong AP or produces an unexpected effect.

## Collect
- spellId, grade, class, caster, target/cell, AP/states/range, normal or critical, fight and profile.
- Determine whether request is refused, server state is wrong, or only displayed event differs.

## Diagnostic / execution path
1. Trace GameNodeProxy → FightHandler.HandleLiveRequestAsync → CastAsync: check current fight, phase/turn, cast rules and cost. Do not disable guards to permit a spell.
2. If cast succeeds inspect SpellEffects.De/Criticos (grade and rows), SpellModifiers then EffectEngine. Distinguish erroneous spell data from a general rule affecting multiple spells.
3. If server HP, states or AP are correct but display differs, inspect CombatActions and wire message instead of the formula.

## Source evidence
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:1040](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L1040) — GameActionFightCastRequest
- [Jondo.Unity.Server/Handlers/FightHandler.cs:2159](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L2159) — HandleLiveRequestAsync
- [Jondo.Unity.Server/Handlers/FightHandler.cs:5817](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L5817) — CastAsync
- [Jondo.Unity.Server/Managers/SpellEffects.cs:520](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellEffects.cs#L520) — De(
- [Jondo.Unity.Server/Managers/SpellEffects.cs:523](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellEffects.cs#L523) — Criticos
- [Jondo.Unity.Server/Managers/EffectEngine.cs:3284](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EffectEngine.cs#L3284) — Resolver(
- [Jondo.Unity.Server/Managers/SpellModifiers.cs:40](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/SpellModifiers.cs#L40) — SpellModifiers
- [Jondo.Unity.Server/Network/CombatActions.cs:7](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/CombatActions.cs#L7) — CombatActions

## Data and persistence
—


## Candidate tests (not executed)
- [Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/SpellDamageOrderTests.cs#L32) — The_flat_reduction
- [Jondo.Unity.Tests/Combat/SpellModifierTests.cs:111](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/SpellModifierTests.cs#L111) — The_AP_cost

## Limits / invariants
- Valid/invalid casts, normal/critical, target/cell, AP and range; verify state and event.
- For a shared formula add a regression case for another spell using the effect.
SpellDamageOrderTests checks reduction and bonus ordering; SpellModifierTests covers AP modifiers and criticals.

## V215 graph: calls, callers and impacts
[V215 graph: calls, callers and impacts](../graph/diag-spell.md) · [JSON](../graph/diag-spell.json). 6 selected roots, 6/8 evidence positions mapped to a containing declaration. No runtime tests.

[Existing detailed guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/en/diag-spell.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/en/diag-spell.md).

## Verification contract
Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
