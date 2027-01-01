# Change dungeons or admission

Content, admission, key, saved progress and exit.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Execution path
DungeonHandler.EnterNewRunAsync starts a new run; EnterByMatchAsync and EnterByItemAsync are distinct entry paths. DungeonProgress.SavedRoom and SetHubWin manage progress. DungeonAdmission handles admission and debits; LeaveAsync handles leaving.

## Where to change
Identify dungeonId, entry/room map, NPC/reply and key. For rooms examine catalogue and DungeonManager; for refusals/keys, DungeonHandler and DungeonAdmission. Do not modify another entry mode without evidence.

## Diagnosis and invariants
Reproduce no-key/key entry, resume, party and leave; check no duplicate debit, persisted progress and return map. Test disconnect.

## Tests to run
DungeonBossRoomTests (Server.Tests), DungeonDataTests and DungeonPlacementTests.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~DungeonDataTests|FullyQualifiedName~DungeonPlacementTests"
```

Suggested command; not run here.

## Pinned sources
- [Jondo.Unity.Server/Handlers/DungeonHandler.cs:258](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonHandler.cs#L258)
- [Jondo.Unity.Server/Handlers/DungeonHandler.cs:436](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonHandler.cs#L436)
- [Jondo.Unity.Server/Handlers/DungeonHandler.cs:474](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonHandler.cs#L474)
- [Jondo.Unity.Server/Handlers/DungeonHandler.cs:604](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonHandler.cs#L604)
- [Jondo.Unity.Server/Managers/DungeonProgress.cs:54](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonProgress.cs#L54)
- [Jondo.Unity.Server/Managers/DungeonProgress.cs:83](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DungeonProgress.cs#L83)
- [Jondo.Unity.Server/Handlers/DungeonAdmission.cs:149](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonAdmission.cs#L149)
- [Jondo.Unity.Tests/Content/DungeonDataTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Content/DungeonDataTests.cs#L1)
- [Jondo.Unity.Tests/Combat/DungeonPlacementTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Combat/DungeonPlacementTests.cs#L1)
- [Jondo.Unity.Server.Tests/DungeonBossRoomTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/DungeonBossRoomTests.cs#L1)
