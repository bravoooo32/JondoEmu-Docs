# Change combat experience

Locate shares, bonuses, caps and payout.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Execution path
FightHandler.PlanRewards (FightRewards.cs) prepares rewards; CombatExperience.Share calculates the share, WithCharacterBonus applies bonuses. The plan applies ExperienceBonusPercent, Almanax and ExperienceLimit.ApplyFor.

## Where to change
For a global rate inspect ServerSettings.ExperienceBonusPercent and WithBonus first. For formula changes edit CombatExperience and tests; do not alter level tables to change gains.

## Diagnosis and invariants
Record base XP, group, level, bonuses and limit. Check order and rounding. Separate regular fights, dreams and Koliseum: FightRewards has distinct branches. Do not apply a bonus twice.

## Tests to run
CombatExperienceTests and ExperienceLimitTests. Read docs/combat-experience.md; cover zero bonus, cap and party.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~CombatExperienceTests|FullyQualifiedName~ExperienceLimitTests"
```

Suggested command; not run here.

## Pinned sources
- [Jondo.Unity.Server/Handlers/FightRewards.cs:141](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L141)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:223](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L223)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:257](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L257)
- [Jondo.Unity.Server/Managers/CombatExperience.cs:120](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CombatExperience.cs#L120)
- [Jondo.Unity.Server/Managers/CombatExperience.cs:141](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CombatExperience.cs#L141)
- [Jondo.Unity.Server/ServerSettings.cs:551](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/ServerSettings.cs#L551)
- [docs/combat-experience.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/combat-experience.md#L1)
- [Jondo.Unity.Tests/Combat/CombatExperienceTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/CombatExperienceTests.cs#L1)
- [Jondo.Unity.Tests/Combat/ExperienceLimitTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/ExperienceLimitTests.cs#L1)
