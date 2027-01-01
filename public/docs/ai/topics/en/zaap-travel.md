# Change travel and zaaps

Discovery, fare, client version and area restrictions.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Execution path
ZaapTravelHandler.ClosedToLevel checks level restrictions; FareOf applies free travel by GameVersion; SaveAsync/OpenAsync manage access. ZaapDiscoveries.KnownMaps/Discover use stored discoveries.

## Where to change
For price trace FareOf and actual calculation/debit; for access/discovery inspect KnownMaps/Discover and handler conditions. Do not remove access checks just to make travel free.

## Diagnosis and invariants
Test free and paid clients, unknown map, insufficient level/funds, valid move and reconnect.

## Tests to run
ZaapCostQueryTests, ZaapDiscoveryTests, ZaapFareTests and NativeZaapTests (Server.Tests).

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~ZaapCostQueryTests|FullyQualifiedName~ZaapDiscoveryTests|FullyQualifiedName~ZaapFareTests"
```

Suggested command; not run here.

## Pinned sources
- [Jondo.Unity.Server/Handlers/ZaapTravelHandler.cs:67](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/ZaapTravelHandler.cs#L67)
- [Jondo.Unity.Server/Handlers/ZaapTravelHandler.cs:79](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/ZaapTravelHandler.cs#L79)
- [Jondo.Unity.Server/Handlers/ZaapTravelHandler.cs:85](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/ZaapTravelHandler.cs#L85)
- [Jondo.Unity.Server/Managers/ZaapDiscoveries.cs:24](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ZaapDiscoveries.cs#L24)
- [Jondo.Unity.Server/Managers/ZaapDiscoveries.cs:60](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/ZaapDiscoveries.cs#L60)
- [Jondo.Unity.Tests/Movement/ZaapCostQueryTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Movement/ZaapCostQueryTests.cs#L1)
- [Jondo.Unity.Tests/Movement/ZaapDiscoveryTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Movement/ZaapDiscoveryTests.cs#L1)
- [Jondo.Unity.Tests/Movement/ZaapFareTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Movement/ZaapFareTests.cs#L1)
- [Jondo.Unity.Server.Tests/NativeZaapTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/NativeZaapTests.cs#L1)
