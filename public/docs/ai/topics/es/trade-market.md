# Depurar intercambios y mercados

Oferta, preparación, propiedad, moneda y persistencia.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Ruta de ejecución
WorkshopDispatch procesa ExchangeAcceptRequest mediante CommissionHandler.AcceptAsync y TradeHandler.AcceptAsync. TradeHandler guarda Offers, Kamas y Ready; expone RequestAsync, MoveAsync, KamasAsync, ReadyAsync y EndAsync. MarketplaceHandler y MarketplaceListings son módulos distintos.

## Dónde modificar
Identificar tipo, dos actores, UID, cantidad y moneda. Cambiar TradeHandler para intercambio directo; seguir MarketplaceHandler/MarketplaceListings para anuncios.

## Diagnóstico e invariantes
Probar cambio después de confirmar, cancelación, desconexión, cantidad inválida, fondos insuficientes y confirmación duplicada. No perder ni duplicar moneda/pilas; no corregir solo UI.

## Pruebas a ejecutar
TradeTests, TradeOfferEventsTests, MarketplaceTests y MarketplaceStorageTests.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~TradeTests|FullyQualifiedName~TradeOfferEventsTests|FullyQualifiedName~MarketplaceTests|FullyQualifiedName~MarketplaceStorageTests"
```

Comando propuesto; no ejecutado aquí.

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
