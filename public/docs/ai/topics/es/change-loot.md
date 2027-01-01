# Cambiar botín y prospección

Del porcentaje por grado al sorteo; distinguir vista previa y recompensa.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Ruta de ejecución
FightHandler.PlanRewards (FightRewards.cs) llama a FightHandler.RollLoot en SessionContext del receptor. DatabaseManager.DropPercentForGrade elige la tasa del grado; GroupPreview.ChanceOf calcula una vista previa aparte.

## Dónde modificar
Para cambiar tasas base, revisar datos de botín y DropPercentForGrade. Para multiplicadores o excepciones, leer RollLoot y NoProspecting/PercentDrop. Cambiar solo GroupPreview no cambia el sorteo real.

## Diagnóstico e invariantes
Comparar grado, fila, criterios, prospección y contexto del receptor. Separar vista previa y sorteo. Probar sin prospección y por grado; confirmar que no se usa el actor de otro personaje.

## Pruebas a ejecutar
Leer MonsterDropGradeTests y ProspectingLootTests. Añadir regresión controlada, no una aserción sobre azar sin control.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~ProspectingLootTests|FullyQualifiedName~MonsterDropGradeTests"
```

Comando propuesto; no ejecutado aquí.

## Pinned sources
- [Jondo.Unity.Server/Handlers/FightRewards.cs:141](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L141)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:206](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L206)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15874](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15874)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15969](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15969)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5346](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5346)
- [Jondo.Unity.Server/Managers/GroupPreview.cs:51](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GroupPreview.cs#L51)
- [Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs#L42)
- [Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:25](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ProspectingLootTests.cs#L25)
