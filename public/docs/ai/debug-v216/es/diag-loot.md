# Botín ausente, tasa inesperada o receptor incorrecto

**diag-loot · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Objetivo
Un objeto no cae, la tasa parece incorrecta o se asigna a otro personaje.

## Recopilar
- ID de monstruo y grado, itemId, misión/criterios, prospección real, modo de combate, personajes y configuración; resultado esperado y observado.
- Distinguir vista previa del bestiario, pantalla de resultados, inventario y asignación a otro personaje.

## Diagnóstico / flujo
1. Si solo falla la vista previa comparar GroupPreview.ChanceOf con el grado. Si falla el sorteo real comprobar DatabaseManager.DropPercentForGrade y lista globalDrops (tasa común), criterios y NoProspecting en RollLoot.
2. Seguir PlanRewards → RollLoot; comprobar SessionContext del receptor, ProspectingOf y DropMultiplier. Probabilidad no nula no garantiza un objeto en un intento.
3. Si el sorteo contiene el objeto pero no el inventario/pantalla, inspeccionar plan y reparto en FightRewards y liquidación en EndFightAsync. No corregir el sorteo si el error aparece después.

## Evidencia del código
- [Jondo.Unity.Server/Handlers/FightRewards.cs:91](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L91) — ProspectingOf
- [Jondo.Unity.Server/Handlers/FightRewards.cs:112](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L112) — DropMultiplier
- [Jondo.Unity.Server/Handlers/FightRewards.cs:141](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L141) — PlanRewards
- [Jondo.Unity.Server/Handlers/FightRewards.cs:206](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L206) — RollLoot
- [Jondo.Unity.Server/Handlers/FightRewards.cs:296](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L296) — RouteSharedLoot
- [Jondo.Unity.Server/Handlers/FightHandler.cs:15874](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L15874) — RollLoot
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5346](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5346) — DropPercentForGrade
- [Jondo.Unity.Server/Managers/DatabaseManager.cs:5357](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/DatabaseManager.cs#L5357) — globalDrops
- [Jondo.Unity.Server/Managers/GroupPreview.cs:51](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/GroupPreview.cs#L51) — ChanceOf
- [Jondo.Unity.Server/Handlers/FightHandler.cs:14760](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L14760) — EndFightAsync

## Datos y persistencia
—

SQL V217: [CharacterItems](../../sql-v217/tables/characteritems.md) · [ItemTemplates](../../sql-v217/tables/itemtemplates.md)


## Pruebas candidatas (no ejecutadas)
- [Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs:42](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/MonsterDropGradeTests.cs#L42) — The_array_gives
- [Jondo.Unity.Tests/Economy/ProspectingLootTests.cs:34](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Economy/ProspectingLootTests.cs#L34) — Prospecting_belongs

## Límites / invariantes
- Reproducir con grado controlado, prospección conocida y criterio verdadero/falso; preferir pruebas deterministas.
- Dos ganadores: comprobar que bonos y objetos ligados a misión llegan al personaje correcto y no se duplica la liquidación.
MonsterDropGradeTests verifica datos del sexto grado; ProspectingLootTests verifica que la prospección es del personaje que sortea el botín.

## Grafo V215: llamadas, llamadores e impactos
[Grafo V215: llamadas, llamadores e impactos](../graph/diag-loot.md) · [JSON](../graph/diag-loot.json). 8 selected roots, 9/10 evidence positions mapped to a containing declaration. No runtime tests.

[Guía detallada existente](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/es/diag-loot.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/es/diag-loot.md).

## Contrato de verificación
No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.
