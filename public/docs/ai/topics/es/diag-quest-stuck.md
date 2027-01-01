# Misión bloqueada u objetivo no validado

Un objetivo sigue activo tras una acción, combate o diálogo; el diario no se actualiza.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Información que recopilar
- questId, stepId, objectiveId, acción exacta, personaje y estado antes/después, PNJ o monstruo, cliente y commit.
- Comparar estado servidor y diario tras volver al mapa y reconectar.
## Árbol de diagnóstico — comprobar en este orden
1. Para petición cliente seguir PlayerActionDispatch hasta QuestHandler.ObjectiveAsync: QuestClaims.ClientMayClaim rechaza objetivos que debe acreditar el servidor. No eludir este control.
2. Consultar bindings/catálogo Quests para el tipo de objetivo real (diálogo, combate, inventario, etc.) y productor servidor; leer Quests.TickAsync y reglas de contenido. Distinguir disparador ausente de acción rechazada.
3. Si el progreso servidor es correcto pero interfaz desactualizada, leer QuestStateService.SendProgressAsync, PushAfterStepAsync y FlushProgressAsync. Al volver del combate se pueden diferir eventos y diálogos; no forzar envíos duplicados.
## Validación e invariantes
- Reproducir desde estado inicial válido, con acción incorrecta y correcta; comprobar una única validación y estado tras reconectar.
- Probar diario por separado y progreso durante combate o al volver al mapa.
## Precedente documentado
QuestStateFlowTests.Woodcutter_victory_credits_the_objective_without_redrawing_quest_ui_in_combat ilustra la diferencia entre progreso y visualización.
## Herramientas de búsqueda IA
```bash
python impact.py ObjectiveAsync --depth 2
python impact.py QuestClaims --depth 2
python impact.py TickAsync --depth 2
python impact.py SendProgressAsync --depth 2
python impact.py FlushProgressAsync --depth 2
```
## Pruebas candidatas, no ejecutadas aquí
- `QuestStateFlowTests` — `Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs:181`
- `QuestStateTests` — `Jondo.Unity.Server.Tests/QuestStateTests.cs:33`
```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~QuestStateFlowTests"
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~QuestStateTests"
```
## Guías relacionadas
- [Cambiar o reparar una misión](change-quest.md)
- [PNJ ausente, invisible o inaccesible](diag-npc-visibility.md)
- [Depurar fuga de contexto del jugador](debug-session.md)

## Pinned sources
- [Jondo.Unity.Server/Network/PlayerActionDispatch.cs:55](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L55)
- [Jondo.Unity.Server/Managers/Quests.cs:3370](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L3370)
- [Jondo.Unity.Server/Handlers/QuestHandler.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L31)
- [Jondo.Unity.Server/Handlers/QuestHandler.cs:37](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L37)
- [Jondo.Unity.Server/Network/QuestStateService.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L38)
- [Jondo.Unity.Server/Network/QuestStateService.cs:70](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L70)
- [Jondo.Unity.Server/Network/QuestStateService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L88)
- [Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs:181](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Quests/QuestStateFlowTests.cs#L181)
- [Jondo.Unity.Server.Tests/QuestStateTests.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/QuestStateTests.cs#L33)
