# Public server mod capabilities

Source commit 41ae9815d52d44d9ccd346810010acb5da96aea5; contract v2. [JSON](mod-capabilities.json).

## Services registered by the host
- [ICharacterWorld](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L672)
- [ICompanionWorld](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L673)
- [ICompanionFightAutomation](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L674)
- [IPartyWorld](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L675)
- [IMovementWorld](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L676)
- [IHarvestWorld](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L677)
- [IQuestWorld](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L678)
- [IAlignmentWorld](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L679)
- [IWorldStorage](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L680)
- [ISimulatedPlayerWorld](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L681)
- [IPlayerbotsWorld](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L682)
- [IMarketplaceWorld](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L683)
- [IItemWorld](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L684)
- [IStorageWorld](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ServerModLoader.cs#L685)

## Hook types consumed in source
- ICompanionMovement: 3 site(s), e.g. [Jondo.Unity.Server/Network/CompanionPresence.cs:15](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/CompanionPresence.cs#L15)
- ICompanionSessionPolicy: 1 site(s), e.g. [Jondo.Unity.Server/Managers/CompanionSessions.cs:10](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CompanionSessions.cs#L10)
- IDialogueCurrency: 1 site(s), e.g. [Jondo.Unity.Server/Handlers/NpcHandler.cs:1386](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/NpcHandler.cs#L1386)
- IDungeonPartyPolicy: 4 site(s), e.g. [Jondo.Unity.Server/Handlers/DungeonAdmission.cs:29](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/DungeonAdmission.cs#L29)
- IFightParticipantPolicy: 1 site(s), e.g. [Jondo.Unity.Server/Mods/FightParticipants.cs:7](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/FightParticipants.cs#L7)
- IItemCraftEffects: 1 site(s), e.g. [Jondo.Unity.Server/Mods/ItemCraftEvents.cs:10](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/ItemCraftEvents.cs#L10)
- IItemEffectPresentation: 1 site(s), e.g. [Jondo.Unity.Server/Network/ItemEffectMessages.cs:17](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/ItemEffectMessages.cs#L17)
- IMarketplaceEvents: 1 site(s), e.g. [Jondo.Unity.Server/Mods/MarketplaceEvents.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/MarketplaceEvents.cs#L70)
- IMarketplacePurchaseEffects: 1 site(s), e.g. [Jondo.Unity.Server/Mods/MarketplaceEvents.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/MarketplaceEvents.cs#L20)
- IMarketplaceReferencePrices: 2 site(s), e.g. [Jondo.Unity.Server/Mods/MarketplaceEvents.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/MarketplaceEvents.cs#L42)
- IPartyMembershipPolicy: 8 site(s), e.g. [Jondo.Unity.Server/Handlers/PartyHandler.cs:59](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/PartyHandler.cs#L59)
- IPlayerActivityPolicy: 3 site(s), e.g. [Jondo.Unity.Server/Mods/PlayerPolicies.cs:10](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/PlayerPolicies.cs#L10)
- IPvpEvents: 3 site(s), e.g. [Jondo.Unity.Server/Mods/PlayerPolicies.cs:35](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Mods/PlayerPolicies.cs#L35)
- IQuestSharingPolicy: 1 site(s), e.g. [Jondo.Unity.Server/Managers/CompanionSessions.cs:24](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/CompanionSessions.cs#L24)
- ISimulatedPlayerEncounters: 2 site(s), e.g. [Jondo.Unity.Server/Bots/SimulatedPlayer.War.cs:208](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Bots/SimulatedPlayer.War.cs#L208)
- ITradeRoutingPolicy: 1 site(s), e.g. [Jondo.Unity.Server/Handlers/TradeHandler.cs:111](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/TradeHandler.cs#L111)

The current public contract does not expose a dedicated custom spell registry or a general cast/damage hook. The engine's public C# methods are not automatically mod contract services. This static scan can miss indirect dispatch; verify the host and contract before adding a feature.
