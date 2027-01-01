# Change jobs and recipes

Trace recipes, workshops, transactions and experience.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Execution path
WorkshopDispatch.TryHandleAsync routes recipe selection, quantity and readiness: ExchangeReadyRequest tries CommissionHandler, TradeHandler and NpcBarterHandler before WorkshopHandler.CraftAsync. CraftHandler.Match/TryResolveRecipe resolve recipes; WorkshopHandler calls JobExperience.CraftCoefficient then CraftBatch.

## Where to change
Verify job, skill and recipe IDs; edit recipe data for a specific recipe or JobExperience for shared gain rules. Do not edit exchange dispatch for recipe logic.

## Diagnosis and invariants
Test quantity, insufficient ingredients, invalid recipe and exact bonus-adjusted gains. Confirm single consumption/production, persistence after reconnect and solo vs commission.

## Tests to run
CraftExperienceTests, CraftQualityTests and WorkshopTests.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~CraftExperienceTests|FullyQualifiedName~CraftQualityTests|FullyQualifiedName~WorkshopTests"
```

Suggested command; not run here.

## Pinned sources
- [Jondo.Unity.Server/Network/WorkshopDispatch.cs:9](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/WorkshopDispatch.cs#L9)
- [Jondo.Unity.Server/Handlers/CraftHandler.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CraftHandler.cs#L43)
- [Jondo.Unity.Server/Handlers/CraftHandler.cs:64](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CraftHandler.cs#L64)
- [Jondo.Unity.Server/Handlers/WorkshopHandler.cs:376](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/WorkshopHandler.cs#L376)
- [Jondo.Unity.Server/Handlers/WorkshopHandler.cs:462](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/WorkshopHandler.cs#L462)
- [Jondo.Unity.Server/Managers/JobExperience.cs:106](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/JobExperience.cs#L106)
- [Jondo.Unity.Tests/Economy/CraftExperienceTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/CraftExperienceTests.cs#L1)
- [Jondo.Unity.Tests/Economy/CraftQualityTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/CraftQualityTests.cs#L1)
- [Jondo.Unity.Tests/Economy/WorkshopTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/WorkshopTests.cs#L1)
