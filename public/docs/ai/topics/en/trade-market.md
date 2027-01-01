# Debug trades and marketplaces

Offer, readiness, object ownership, currency and persistence.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Execution path
WorkshopDispatch handles ExchangeAcceptRequest via CommissionHandler.AcceptAsync then TradeHandler.AcceptAsync. TradeHandler stores Offers, Kamas and Ready and exposes RequestAsync, MoveAsync, KamasAsync, ReadyAsync and EndAsync. MarketplaceHandler and MarketplaceListings are separate marketplace modules.

## Where to change
Identify exchange kind, both actors, UID, quantity and currency. Edit TradeHandler for direct-trade rules; trace MarketplaceHandler/MarketplaceListings for listings, not TradeHandler.

## Diagnosis and invariants
Test changing after readiness, cancellation, disconnect, invalid quantity, insufficient funds and duplicate confirmation. Currency and stacks must not disappear or duplicate; do not repair UI only.

## Tests to run
TradeTests, TradeOfferEventsTests, MarketplaceTests and MarketplaceStorageTests.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~TradeTests|FullyQualifiedName~TradeOfferEventsTests|FullyQualifiedName~MarketplaceTests|FullyQualifiedName~MarketplaceStorageTests"
```

Suggested command; not run here.

## Pinned sources
- [Jondo.Unity.Server/Network/WorkshopDispatch.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/WorkshopDispatch.cs#L43)
- [Jondo.Unity.Server/Handlers/TradeHandler.cs:22](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/TradeHandler.cs#L22)
- [Jondo.Unity.Server/Handlers/TradeHandler.cs:176](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/TradeHandler.cs#L176)
- [Jondo.Unity.Server/Handlers/TradeHandler.cs:322](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/TradeHandler.cs#L322)
- [Jondo.Unity.Server/Handlers/TradeHandler.cs:556](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/TradeHandler.cs#L556)
- [Jondo.Unity.Server/Handlers/MarketplaceHandler.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/MarketplaceHandler.cs#L1)
- [Jondo.Unity.Server/Managers/MarketplaceListings.cs:73](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/MarketplaceListings.cs#L73)
- [Jondo.Unity.Tests/Economy/TradeTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/TradeTests.cs#L1)
- [Jondo.Unity.Tests/Economy/TradeOfferEventsTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/TradeOfferEventsTests.cs#L1)
- [Jondo.Unity.Tests/Economy/MarketplaceTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MarketplaceTests.cs#L1)
- [Jondo.Unity.Tests/Economy/MarketplaceStorageTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MarketplaceStorageTests.cs#L1)
