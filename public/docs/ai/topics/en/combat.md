# Combat, spells and effects

Locate the combat engine, effects and experience calculation.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Engine and data
The upstream documentation describes a shared combat engine and spell-data-driven effect handling. Unity source entry points include EffectEngine, EffectTable, SpellTable, FightInvariants and FightProtocol.

## Technical entry points
| Component | Inspect for |
| --- | --- |
| EffectEngine.cs | Effect resolution |
| EffectTable.cs / SpellTable.cs | Effect and spell data |
| FightProtocol.cs | Combat messages |
| CombatExperience.cs | Experience calculation |
| FightInvariants.cs | Fight invariants |

## Verify a mechanic
The README distinguishes automated checks from observed client behavior. See fight.md and docs/effect-coverage.txt. Coverage changes with revisions; historic counts do not prove current behavior.

## Pinned sources
- [README.md:839](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/README.md#L839)
- [README.md:961](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/README.md#L961)
- [docs/fight.md:10](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/fight.md#L10)
- [Jondo.Unity.Server/Managers/EffectEngine.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/EffectEngine.cs#L1)
- [Jondo.Unity.Server/Managers/CombatExperience.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CombatExperience.cs#L1)
- [Jondo.Unity.Server/Network/FightProtocol.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/FightProtocol.cs#L1)
