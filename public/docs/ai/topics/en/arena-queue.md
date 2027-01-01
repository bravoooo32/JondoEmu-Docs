# Change arena matchmaking queues

Enrollment, units, matching and queue restoration.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Execution path
KoliseoHandler.EnrolPartyAsync enrolls parties. KoliseoQueue.EnrolUnit, LeaveWithUnit, TryMatch, TryFill and Restore manage candidates. RatingWindow/CanMeet are matching rules; KoliseoRewards is separate.

## Where to change
For matching criteria read CanMeet and RatingWindow then TryMatch/TryFill. For rewards inspect KoliseoRewards, not the queue. Distinguish dungeon MatchmakingHandler from arena queue.

## Diagnosis and invariants
Test partial units, wait time, rating window, cancellation/refusal; preserve party membership and prevent duplicate enrollments. Test restoration after failed offer.

## Tests to run
KoliseoEnrolTests, KoliseoFillTests, KoliseoOfferTests and KoliseoRewardsTests.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~KoliseoEnrolTests|FullyQualifiedName~KoliseoFillTests|FullyQualifiedName~KoliseoOfferTests|FullyQualifiedName~KoliseoRewardsTests"
```

Suggested command; not run here.

## Pinned sources
- [Jondo.Unity.Server/Handlers/KoliseoHandler.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/KoliseoHandler.cs#L31)
- [Jondo.Unity.Server/Managers/KoliseoQueue.cs:106](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoQueue.cs#L106)
- [Jondo.Unity.Server/Managers/KoliseoQueue.cs:157](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoQueue.cs#L157)
- [Jondo.Unity.Server/Managers/KoliseoQueue.cs:238](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoQueue.cs#L238)
- [Jondo.Unity.Server/Managers/KoliseoQueue.cs:277](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoQueue.cs#L277)
- [Jondo.Unity.Server/Managers/KoliseoQueue.cs:301](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/KoliseoQueue.cs#L301)
- [Jondo.Unity.Tests/Network/KoliseoEnrolTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Network/KoliseoEnrolTests.cs#L1)
- [Jondo.Unity.Tests/Network/KoliseoFillTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Network/KoliseoFillTests.cs#L1)
- [Jondo.Unity.Tests/Network/KoliseoOfferTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Network/KoliseoOfferTests.cs#L1)
- [Jondo.Unity.Tests/Combat/KoliseoRewardsTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/KoliseoRewardsTests.cs#L1)
