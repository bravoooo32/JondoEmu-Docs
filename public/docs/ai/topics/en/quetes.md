# Quests and achievements

Data, criteria, validation and objective tracking.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Quests
Quest definitions come from client data and reconstructed server behavior. QuestStateService is an entry point for state tracking; CharacterQuests is created by DatabaseManager.

## Achievements
achievements.md separates objective criteria from rewards. Achievements.cs and AchievementStateService are server entry points; CharacterAchievements persists the state.

## Zone-by-zone validation
The repository contains quest validation reports per zone and client. A report represents its tests, not a guarantee across versions. See the [upstream source library](sources.md).

## Pinned sources
- [docs/quests.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/quests.md#L1)
- [docs/achievements.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/achievements.md#L1)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:435](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L435)
- [Jondo.Unity.Server/Managers/Achievements.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Achievements.cs#L1)
- [Jondo.Unity.Server/Network/QuestStateService.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L1)
