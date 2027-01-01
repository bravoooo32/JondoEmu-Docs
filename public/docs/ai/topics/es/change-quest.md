# Cambiar o reparar una misión

Del catálogo y objetivo al progreso, diario y marcadores.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Ruta de ejecución
PlayerActionDispatch recibe QuestObjectiveValidationRequest y llama a QuestHandler.ObjectiveAsync. Quests carga catálogo/progreso (Load/LoadFrom), procesa respuestas y diálogos (OnReplyAsync/OnTalkingToAsync). QuestStateService sincroniza diario y marcadores.

## Dónde modificar
Para contenido, localizar IDs de misión/paso/objetivo en catálogo y pruebas. Para reglas generales, leer Quests y QuestHandler. Para fallo visual, revisar QuestStateService y QuestMessages antes de persistencia.

## Diagnóstico e invariantes
Reproducir con estado inicial correcto. Probar validación inválida, progreso, reconexión y diario. QuestStateService difiere eventos en combate: revisar SendProgressAsync/FlushProgressAsync antes de forzar envíos.

## Pruebas a ejecutar
QuestStateTests y pruebas de contenido en Jondo.Unity.Tests/Content. Contrato: QuestStateContractTests.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~QuestStateTests"
```

Comando propuesto; no ejecutado aquí.

## Pinned sources
- [Jondo.Unity.Server/Network/PlayerActionDispatch.cs:52](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L52)
- [Jondo.Unity.Server/Handlers/QuestHandler.cs:31](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/QuestHandler.cs#L31)
- [Jondo.Unity.Server/Managers/Quests.cs:125](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L125)
- [Jondo.Unity.Server/Managers/Quests.cs:205](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L205)
- [Jondo.Unity.Server/Managers/Quests.cs:282](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Quests.cs#L282)
- [Jondo.Unity.Server/Network/QuestStateService.cs:38](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L38)
- [Jondo.Unity.Server/Network/QuestStateService.cs:88](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/QuestStateService.cs#L88)
- [Jondo.Unity.Server.Tests/QuestStateTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/QuestStateTests.cs#L1)
