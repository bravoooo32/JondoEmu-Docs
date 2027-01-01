# PNJ ausente, invisible o inaccesible

El PNJ no aparece, no se abre su diálogo o la visibilidad difiere entre personajes.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Información que recopilar
- mapId, npcId y contextualId si se conoce; estado de misión/etapa, evento, cliente, commit.
- Comparar dos personajes con diferente progreso y determinar si falta al cargar el mapa o tras un objetivo.
## Árbol de diagnóstico — comprobar en este orden
1. Inspeccionar NpcSpawns y colocación escrita: Npcs.Read y Npcs.Of(mapId). Si no está en las colocaciones cargadas, comprobar datos y plantilla antes de la visibilidad.
2. Si figura en Of pero está oculto, leer Npcs.VisibleNow y VisibleAsThingsStand: criterio, reglas estacionales, sala vencida, guardián de mazmorra y contexto del personaje. Npcs.Find rechaza actores invisibles.
3. Si la visibilidad del servidor es correcta, seguir Npcs.Of → VisibleNow → MapActorMessages.Npc en MapInformationMessages. Si solo falta el diálogo, comprobar NpcDialogues.For y progreso en lugar de mover el PNJ.
## Validación e invariantes
- Comprobar visibilidad e interacción de personaje elegible y no elegible, antes/después del objetivo y recarga.
- No eliminar criterios para todos los jugadores; corregir el dato o regla defectuosa.
## Precedente documentado
BrotherhoodQuestNpcVisibilityTests verifica que un PNJ aparece y desaparece solo para el dueño de misión; AbsentNpcPlacementTests cubre una colocación con PNJ o mapa ausente.
## Herramientas de búsqueda IA
```bash
python impact.py VisibleNow --depth 2
python impact.py VisibleAsThingsStand --depth 2
python impact.py NpcDialogues --depth 2
python impact.py MapInformationMessages --depth 2
python impact.py NpcSpawns --kind table
python impact.py NpcTemplates --kind table
```
## Pruebas candidatas, no ejecutadas aquí
- `BrotherhoodQuestNpcVisibilityTests` — `Jondo.Unity.Tests/Quests/BrotherhoodQuestNpcVisibilityTests.cs:19`
- `AbsentNpcPlacementTests` — `Jondo.Unity.Tests/World/AbsentNpcPlacementTests.cs:20`
```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~AbsentNpcPlacementTests|FullyQualifiedName~BrotherhoodQuestNpcVisibilityTests"
```
## Guías relacionadas
- [Cambiar o reparar una misión](change-quest.md)
- [Mundo, mapas e interacciones](monde.md)
- [Depurar fuga de contexto del jugador](debug-session.md)

## Pinned sources
- [Jondo.Unity.Server/Managers/Npcs.cs:71](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L71)
- [Jondo.Unity.Server/Managers/Npcs.cs:75](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L75)
- [Jondo.Unity.Server/Managers/Npcs.cs:222](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L222)
- [Jondo.Unity.Server/Managers/Npcs.cs:620](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L620)
- [Jondo.Unity.Server/Managers/Npcs.cs:638](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Npcs.cs#L638)
- [Jondo.Unity.Server/Managers/NpcDialogues.cs:87](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/NpcDialogues.cs#L87)
- [Jondo.Unity.Server/Network/MapInformationMessages.cs:134](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationMessages.cs#L134)
- [Jondo.Unity.Tests/Quests/BrotherhoodQuestNpcVisibilityTests.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/BrotherhoodQuestNpcVisibilityTests.cs#L19)
- [Jondo.Unity.Tests/World/AbsentNpcPlacementTests.cs:20](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/World/AbsentNpcPlacementTests.cs#L20)
