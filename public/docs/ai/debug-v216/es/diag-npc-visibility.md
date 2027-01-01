# PNJ ausente, invisible o inaccesible

**diag-npc-visibility · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Objetivo
El PNJ no aparece, no se abre su diálogo o la visibilidad difiere entre personajes.

## Recopilar
- mapId, npcId y contextualId si se conoce; estado de misión/etapa, evento, cliente, commit.
- Comparar dos personajes con diferente progreso y determinar si falta al cargar el mapa o tras un objetivo.

## Diagnóstico / flujo
1. Inspeccionar NpcSpawns y colocación escrita: Npcs.Read y Npcs.Of(mapId). Si no está en las colocaciones cargadas, comprobar datos y plantilla antes de la visibilidad.
2. Si figura en Of pero está oculto, leer Npcs.VisibleNow y VisibleAsThingsStand: criterio, reglas estacionales, sala vencida, guardián de mazmorra y contexto del personaje. Npcs.Find rechaza actores invisibles.
3. Si la visibilidad del servidor es correcta, seguir Npcs.Of → VisibleNow → MapActorMessages.Npc en MapInformationMessages. Si solo falta el diálogo, comprobar NpcDialogues.For y progreso en lugar de mover el PNJ.

## Evidencia del código
- [Jondo.Unity.Server/Managers/Npcs.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L71) — VisibleNow
- [Jondo.Unity.Server/Managers/Npcs.cs:75](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L75) — VisibleAsThingsStand
- [Jondo.Unity.Server/Managers/Npcs.cs:222](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L222) — FROM NpcSpawns
- [Jondo.Unity.Server/Managers/Npcs.cs:620](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L620) — Of(
- [Jondo.Unity.Server/Managers/Npcs.cs:638](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L638) — Find(
- [Jondo.Unity.Server/Managers/NpcDialogues.cs:87](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/NpcDialogues.cs#L87) — For(
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:134](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L134) — Npcs.Of

## Datos y persistencia
`NpcSpawns`, `NpcTemplates`

SQL V217: [NpcSpawns](../../sql-v217/tables/npcspawns.md) · [NpcTemplates](../../sql-v217/tables/npctemplates.md)


## Pruebas candidatas (no ejecutadas)
- [Jondo.Unity.Tests/Quests/BrotherhoodQuestNpcVisibilityTests.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/BrotherhoodQuestNpcVisibilityTests.cs#L19) — Feca_appears
- [Jondo.Unity.Tests/World/AbsentNpcPlacementTests.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/AbsentNpcPlacementTests.cs#L20) — A_placement_whose

## Límites / invariantes
- Comprobar visibilidad e interacción de personaje elegible y no elegible, antes/después del objetivo y recarga.
- No eliminar criterios para todos los jugadores; corregir el dato o regla defectuosa.
BrotherhoodQuestNpcVisibilityTests verifica que un PNJ aparece y desaparece solo para el dueño de misión; AbsentNpcPlacementTests cubre una colocación con PNJ o mapa ausente.

## Grafo V215: llamadas, llamadores e impactos
[Grafo V215: llamadas, llamadores e impactos](../graph/diag-npc-visibility.md) · [JSON](../graph/diag-npc-visibility.json). 7 selected roots, 7/7 evidence positions mapped to a containing declaration. No runtime tests.

[Guía detallada existente](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/es/diag-npc-visibility.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/es/diag-npc-visibility.md).

## Contrato de verificación
No deduzcas la causa del fallo de una referencia. Abre el código fijado, verifica las condiciones y los datos y propón una corrección mínima y una prueba focalizada. No afirmes que compilaste o ejecutaste pruebas sin resultados.
