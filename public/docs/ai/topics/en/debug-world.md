# Debug movement and interactions

Distinguish roleplay movement, combat, map transition and interaction.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Execution path
MovementDispatch.TryHandleAsync recognizes movement requests and checks authenticated session, character and world. It freezes combat/roleplay context: combat uses FightHandler.HandleMovementAsync; otherwise WorldMoveHandler. Interactions use InteractiveActionHandler.UseAsync; InteractiveUseMessages builds start/end events.

## Where to change
For map transitions examine dispatch and WorldMoveHandler before client map/presence. For interactives capture mapId, elementId and skill; inspect handler and data/conditions. For display issues look at MapInformationService/MapPresenceService.

## Diagnosis and invariants
Reproduce move, cancel, confirmation, map transition and fight transition. Avoid dispatching the same request twice when an arrival hook starts combat. Verify interactive release and other-player visibility.

## Tests to run
MovementDispatchTests, InteractiveUseDispatchTests, MapInformationServiceTests and MapPresenceServiceTests.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~MovementDispatchTests|FullyQualifiedName~InteractiveUseDispatchTests|FullyQualifiedName~MapPresenceServiceTests"
```

Suggested command; not run here.

## Pinned sources
- [Jondo.Unity.Server/Network/MovementDispatch.cs:10](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MovementDispatch.cs#L10)
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:684](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L684)
- [Jondo.Unity.Server/Handlers/InteractiveActionHandler.cs:41](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/InteractiveActionHandler.cs#L41)
- [Jondo.Unity.Server/Network/InteractiveUseMessages.cs:8](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/InteractiveUseMessages.cs#L8)
- [Jondo.Unity.Server/Network/MapPresenceService.cs:16](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapPresenceService.cs#L16)
- [Jondo.Unity.Server/Network/MapInformationService.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/MapInformationService.cs#L1)
- [Jondo.Unity.Server.Tests/MovementDispatchTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MovementDispatchTests.cs#L1)
- [Jondo.Unity.Server.Tests/InteractiveUseDispatchTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/InteractiveUseDispatchTests.cs#L1)
- [Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/MapPresenceServiceTests.cs#L1)
