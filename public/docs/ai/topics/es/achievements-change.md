# Cambiar logros y recompensas

Catálogo, disparador, progreso, diario y solicitud de recompensa.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Ruta de ejecución
Achievements.Load y LoadFrom cargan catálogo y estado. AchievementWatcher.FightEnded recibe final de combate; PlayerActionDispatch envía AchievementRewardRequest a Achievements.ClaimAsync. AchievementStateService.SendListAsync/AnnounceAsync gestiona presentación.

## Dónde modificar
Identificar achievementId y objetivo/criterio; localizar catálogo JSON y disparador. Para pago leer ClaimAsync y llamadas antes de cambiar cálculo. Anuncio no prueba pago.

## Diagnóstico e invariantes
Probar criterio verdadero/falso, progreso, reclamación repetida y reconexión. Verificar diario y persistencia por separado.

## Pruebas a ejecutar
AchievementEngineTests, AchievementObjectiveCriterionTests y AchievementStateTests (Server.Tests).

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~AchievementEngineTests|FullyQualifiedName~AchievementObjectiveCriterionTests"
```

Comando propuesto; no ejecutado aquí.

## Pinned sources
- [Jondo.Unity.Server/Managers/Achievements.cs:63](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Achievements.cs#L63)
- [Jondo.Unity.Server/Managers/Achievements.cs:127](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Achievements.cs#L127)
- [Jondo.Unity.Server/Handlers/AchievementWatcher.cs:23](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/AchievementWatcher.cs#L23)
- [Jondo.Unity.Server/Network/PlayerActionDispatch.cs:49](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L49)
- [Jondo.Unity.Server/Network/AchievementStateService.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/AchievementStateService.cs#L19)
- [Jondo.Unity.Tests/Content/AchievementEngineTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Content/AchievementEngineTests.cs#L1)
- [Jondo.Unity.Tests/Content/AchievementObjectiveCriterionTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Content/AchievementObjectiveCriterionTests.cs#L1)
- [Jondo.Unity.Server.Tests/AchievementStateTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/AchievementStateTests.cs#L1)
