# Déboguer les échanges et hôtels de vente

Offre, validation, propriété des objets, kamas et persistance.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Chemin d’exécution
WorkshopDispatch traite ExchangeAcceptRequest avec CommissionHandler.AcceptAsync puis TradeHandler.AcceptAsync. TradeHandler définit Offers, Kamas et Ready, expose RequestAsync, MoveAsync, KamasAsync, ReadyAsync et EndAsync. MarketplaceHandler et MarketplaceListings sont les modules distincts de marché.

## Où modifier
Identifier le type d’échange, les deux acteurs, UID d’objet, quantité et kamas. Modifier TradeHandler pour règle d’échange direct ; remonter dans MarketplaceHandler/MarketplaceListings pour vente persistante, pas dans TradeHandler.

## Diagnostic et invariants
Tester modification après validation, annulation, déconnexion, quantité invalide, fonds insuffisants et double confirmation. Les sommes et piles ne doivent ni disparaître ni être dupliquées ; ne pas corriger seulement un événement UI.

## Tests à exécuter
TradeTests, TradeOfferEventsTests, MarketplaceTests et MarketplaceStorageTests.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~TradeTests|FullyQualifiedName~TradeOfferEventsTests|FullyQualifiedName~MarketplaceTests|FullyQualifiedName~MarketplaceStorageTests"
```

Commande proposée ; non exécutée ici.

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
