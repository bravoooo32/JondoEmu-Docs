# Debug player-context leakage

Explicit session, ambient facade and isolation across characters.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Execution path
GameNodeProxy wraps packet processing with SessionContext.Push; GameSession.cs defines SessionContext. Some legacy services read the ambient facade (see proxy comments); FightRewards pushes the recipient context for RollLoot.

## Where to change
Find every SessionContext.State read and methods accepting GameSession/SessionState. Prefer explicit actor parameters where appropriate; when legacy services require it, use a correctly scoped Push.

## Diagnosis and invariants
Reproduce with two accounts/characters, interleaved actions or multiple rewards. Check before/after await, scope disposal, disconnection and other-player updates. Never fix by making the actor global static.

## Tests to run
TrafficSessionIdentityTests and subsystem-specific multi-character tests. Assert both actors, not only the first result.

```bash
dotnet test Jondo.Unity.Tests -c Release --filter "FullyQualifiedName~TrafficSessionIdentityTests"
```

Suggested command; not run here.

## Pinned sources
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:153](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L153)
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:492](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L492)
- [Jondo.Unity.Server/Network/GameSession.cs:222](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameSession.cs#L222)
- [Jondo.Unity.Server/Handlers/FightRewards.cs:206](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightRewards.cs#L206)
- [Jondo.Unity.Tests/Diagnostics/TrafficSessionIdentityTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Tests/Diagnostics/TrafficSessionIdentityTests.cs#L1)
