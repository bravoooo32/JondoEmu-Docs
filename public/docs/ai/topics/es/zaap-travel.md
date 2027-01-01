# Cambiar transporte y zaaps

Descubrimiento, coste, versión y restricción de zona.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Ruta de ejecución
ZaapTravelHandler.ClosedToLevel comprueba nivel; FareOf aplica gratuidad según GameVersion; SaveAsync/OpenAsync gestionan acceso. ZaapDiscoveries.KnownMaps/Discover usan descubrimientos persistidos.

## Dónde modificar
Para precio seguir FareOf y cálculo/débito; para acceso revisar KnownMaps/Discover y condiciones. No quitar comprobaciones de acceso para transporte gratis.

## Diagnóstico e invariantes
Probar clientes gratuito/pago, mapa desconocido, nivel/fondos insuficientes, movimiento válido y reconexión.

## Pruebas a ejecutar
ZaapCostQueryTests, ZaapDiscoveryTests, ZaapFareTests y NativeZaapTests (Server.Tests).

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~ZaapCostQueryTests|FullyQualifiedName~ZaapDiscoveryTests|FullyQualifiedName~ZaapFareTests"
```

Comando propuesto; no ejecutado aquí.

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
