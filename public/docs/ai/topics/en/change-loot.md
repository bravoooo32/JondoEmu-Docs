# Change drops and prospecting

Trace grade-dependent rates through actual rolls; distinguish preview and payout.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Execution path
FightHandler.PlanRewards (FightRewards.cs) calls FightHandler.RollLoot within the recipient’s SessionContext. DatabaseManager.DropPercentForGrade picks the grade rate; GroupPreview.ChanceOf computes a separate preview.

## Where to change
To change base rates, inspect monster drop data and DropPercentForGrade. For multipliers or exceptions inspect RollLoot and NoProspecting/PercentDrop. Changing GroupPreview alone does not change the actual roll.

## Diagnosis and invariants
Compare grade, drop row, criteria, prospecting and recipient context. Distinguish preview from actual roll. Test a no-prospecting drop and grade-specific drop; confirm rewards do not use another character’s actor.

## Tests to run
Read MonsterDropGradeTests and ProspectingLootTests first. Add a controlled regression rather than asserting an uncontrolled random roll.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~ProspectingLootTests|FullyQualifiedName~MonsterDropGradeTests"
```

Suggested command; not run here.

## Pinned sources
- [Jondo.Unity.Server/Handlers/FightRewards.cs:141](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L141)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:206](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L206)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15874](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15874)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15969](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15969)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5346](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5346)
- [Jondo.Unity.Server/Managers/GroupPreview.cs:51](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GroupPreview.cs#L51)
- [Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs#L42)
- [Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:25](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ProspectingLootTests.cs#L25)
