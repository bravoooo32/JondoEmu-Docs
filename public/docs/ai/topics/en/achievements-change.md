# Change achievements and rewards

Catalogue, trigger, progress, journal and reward request.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Execution path
Achievements.Load and LoadFrom load catalogue and state. AchievementWatcher.FightEnded receives fight completion; PlayerActionDispatch sends AchievementRewardRequest to Achievements.ClaimAsync. AchievementStateService.SendListAsync/AnnounceAsync manage presentation.

## Where to change
Identify achievementId and objective/criterion; locate catalogue in JSON index and actual trigger. For payout read ClaimAsync and calls before editing the calculation. Announcement is not payment proof.

## Diagnosis and invariants
Test true/false criterion, progress, repeated claim and reconnect. Verify journal and persistence separately.

## Tests to run
AchievementEngineTests, AchievementObjectiveCriterionTests and AchievementStateTests (Server.Tests).

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~AchievementEngineTests|FullyQualifiedName~AchievementObjectiveCriterionTests"
```

Suggested command; not run here.

## Pinned sources
- [Jondo.Unity.Server/Managers/Achievements.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Achievements.cs#L63)
- [Jondo.Unity.Server/Managers/Achievements.cs:127](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Achievements.cs#L127)
- [Jondo.Unity.Server/Handlers/AchievementWatcher.cs:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/AchievementWatcher.cs#L23)
- [Jondo.Unity.Server/Network/PlayerActionDispatch.cs:49](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L49)
- [Jondo.Unity.Server/Network/AchievementStateService.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/AchievementStateService.cs#L19)
- [Jondo.Unity.Tests/Content/AchievementEngineTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Content/AchievementEngineTests.cs#L1)
- [Jondo.Unity.Tests/Content/AchievementObjectiveCriterionTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Content/AchievementObjectiveCriterionTests.cs#L1)
- [Jondo.Unity.Server.Tests/AchievementStateTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/AchievementStateTests.cs#L1)
