# Change or fix a quest

From catalogue and objective to progress, journal and markers.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Execution path
PlayerActionDispatch receives QuestObjectiveValidationRequest and calls QuestHandler.ObjectiveAsync. Quests loads catalogue/progress (Load/LoadFrom), handles replies/dialogues (OnReplyAsync/OnTalkingToAsync). QuestStateService synchronizes journal and markers.

## Where to change
For content, locate quest/step/objective IDs in the catalogue and content tests. For generic rules, read Quests and QuestHandler. For display-only issues inspect QuestStateService and QuestMessages before persistence.

## Diagnosis and invariants
Reproduce with the correct initial character state. Test invalid validation, progress, reconnect and journal. QuestStateService defers some events during fights: inspect SendProgressAsync/FlushProgressAsync before forcing sends.

## Tests to run
QuestStateTests and quest-specific content tests in Jondo.Unity.Tests/Content. Protocol contracts: QuestStateContractTests.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~QuestStateTests"
```

Suggested command; not run here.

## Pinned sources
- [Jondo.Unity.Server/Network/PlayerActionDispatch.cs:52](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L52)
- [Jondo.Unity.Server/Handlers/QuestHandler.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L31)
- [Jondo.Unity.Server/Managers/Quests.cs:125](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L125)
- [Jondo.Unity.Server/Managers/Quests.cs:205](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L205)
- [Jondo.Unity.Server/Managers/Quests.cs:282](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L282)
- [Jondo.Unity.Server/Network/QuestStateService.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L38)
- [Jondo.Unity.Server/Network/QuestStateService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L88)
- [Jondo.Unity.Server.Tests/QuestStateTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/QuestStateTests.cs#L1)
