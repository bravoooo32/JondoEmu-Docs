# Botín ausente, tasa inesperada o receptor incorrecto

Un objeto no cae, la tasa parece incorrecta o se asigna a otro personaje.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Información que recopilar
- ID de monstruo y grado, itemId, misión/criterios, prospección real, modo de combate, personajes y configuración; resultado esperado y observado.
- Distinguir vista previa del bestiario, pantalla de resultados, inventario y asignación a otro personaje.
## Árbol de diagnóstico — comprobar en este orden
1. Si solo falla la vista previa comparar GroupPreview.ChanceOf con el grado. Si falla el sorteo real comprobar DatabaseManager.DropPercentForGrade y lista globalDrops (tasa común), criterios y NoProspecting en RollLoot.
2. Seguir PlanRewards → RollLoot; comprobar SessionContext del receptor, ProspectingOf y DropMultiplier. Probabilidad no nula no garantiza un objeto en un intento.
3. Si el sorteo contiene el objeto pero no el inventario/pantalla, inspeccionar plan y reparto en FightRewards y liquidación en EndFightAsync. No corregir el sorteo si el error aparece después.
## Validación e invariantes
- Reproducir con grado controlado, prospección conocida y criterio verdadero/falso; preferir pruebas deterministas.
- Dos ganadores: comprobar que bonos y objetos ligados a misión llegan al personaje correcto y no se duplica la liquidación.
## Precedente documentado
MonsterDropGradeTests verifica datos del sexto grado; ProspectingLootTests verifica que la prospección es del personaje que sortea el botín.
## Herramientas de búsqueda IA
```bash
python impact.py RollLoot --depth 2
python impact.py PlanRewards --depth 2
python impact.py DropPercentForGrade --depth 2
python impact.py ChanceOf --depth 2
python impact.py RouteSharedLoot --depth 2
```
## Pruebas candidatas, no ejecutadas aquí
- `MonsterDropGradeTests` — `Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs:42`
- `ProspectingLootTests` — `Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:34`
```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~MonsterDropGradeTests|FullyQualifiedName~ProspectingLootTests"
```
## Guías relacionadas
- [Cambiar botín y prospección](change-loot.md)
- [Depurar fuga de contexto del jugador](debug-session.md)
- [Combate bloqueado al final o sin pantalla de resultados](diag-fight-end.md)

## Pinned sources
- [Jondo.Unity.Server/Handlers/FightRewards.cs:91](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L91)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:112](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L112)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:141](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L141)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:206](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L206)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:296](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L296)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15874](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15874)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5346](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5346)
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5357](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5357)
- [Jondo.Unity.Server/Managers/GroupPreview.cs:51](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GroupPreview.cs#L51)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14760](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14760)
- [Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs#L42)
- [Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ProspectingLootTests.cs#L34)
