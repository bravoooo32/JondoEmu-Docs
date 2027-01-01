# Debug a network request

From rejected request to profile, dispatch and events.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Execution path
GameNodeProxy decodes frames and records rejections through RequestDiagnostics. On typed messages it tries dispatchers; PlayerActionDispatch checks GameEntryDispatch.IsAllowed then SessionContext.Push. GameSession.SendAsync emits events.

## Where to change
Locate the exact type in Protocol.Game/Connection and target profile in docs/protocol-targets.md. On decode failure inspect mapping/profile before handler; on missing handler add dispatch in the relevant component.

## Diagnosis and invariants
Capture correlation IDs, session phase and client version. Do not assume another profile’s alias is proven. Verify authorization before mutation and response shape. Do not log secrets.

## Tests to run
RequestDiagnosticsTests and relevant dispatch suites; mappings belong to Protocol.Game.Tests.

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~RequestDiagnosticsTests"
```

Suggested command; not run here.

## Pinned sources
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:444](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L444)
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:570](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L570)
- [Jondo.Unity.Server/Network/PlayerActionDispatch.cs:9](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/PlayerActionDispatch.cs#L9)
- [Jondo.Unity.Server/Network/GameEntryDispatch.cs:8](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameEntryDispatch.cs#L8)
- [Jondo.Unity.Server/Network/GameSession.cs:152](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameSession.cs#L152)
- [Jondo.Unity.Server/Network/RequestDiagnostics.cs:13](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L13)
- [docs/protocol-targets.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/protocol-targets.md#L1)
- [Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs#L1)
