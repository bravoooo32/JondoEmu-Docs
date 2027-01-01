# Cambiar oficios y recetas

Trazar recetas, talleres, transacciones y experiencia.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Ruta de ejecución
WorkshopDispatch.TryHandleAsync distribuye receta, cantidad y preparación: ExchangeReadyRequest intenta CommissionHandler, TradeHandler y NpcBarterHandler antes de WorkshopHandler.CraftAsync. CraftHandler.Match/TryResolveRecipe resuelven recetas; WorkshopHandler usa JobExperience.CraftCoefficient y CraftBatch.

## Dónde modificar
Verificar ID oficio, skill y receta; cambiar datos de receta concreta o JobExperience para ganancias generales. No alterar despacho por una regla de receta.

## Diagnóstico e invariantes
Probar cantidad, materiales insuficientes, receta inválida y ganancia con bono. Confirmar consumo/producción únicos, persistencia y solo/comisión.

## Pruebas a ejecutar
CraftExperienceTests, CraftQualityTests y WorkshopTests.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~CraftExperienceTests|FullyQualifiedName~CraftQualityTests|FullyQualifiedName~WorkshopTests"
```

Comando propuesto; no ejecutado aquí.

## Pinned sources
- [Jondo.Unity.Server/Network/WorkshopDispatch.cs:9](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/WorkshopDispatch.cs#L9)
- [Jondo.Unity.Server/Handlers/CraftHandler.cs:43](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CraftHandler.cs#L43)
- [Jondo.Unity.Server/Handlers/CraftHandler.cs:64](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/CraftHandler.cs#L64)
- [Jondo.Unity.Server/Handlers/WorkshopHandler.cs:376](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/WorkshopHandler.cs#L376)
- [Jondo.Unity.Server/Handlers/WorkshopHandler.cs:462](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/WorkshopHandler.cs#L462)
- [Jondo.Unity.Server/Managers/JobExperience.cs:106](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/JobExperience.cs#L106)
- [Jondo.Unity.Tests/Economy/CraftExperienceTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/CraftExperienceTests.cs#L1)
- [Jondo.Unity.Tests/Economy/CraftQualityTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/CraftQualityTests.cs#L1)
- [Jondo.Unity.Tests/Economy/WorkshopTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/WorkshopTests.cs#L1)
