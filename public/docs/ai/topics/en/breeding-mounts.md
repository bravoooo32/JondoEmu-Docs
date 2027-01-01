# Change breeding and mounts

Paddock requests, simulation, clone, extraction and mating.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Execution path
BreedingDispatch.TryHandleAsync routes paddock requests to BreedingHandler: SimulateFuelAsync, ExtractAsync, CloneAsync, PreviewMatingAsync and BreedAsync. Mounts.Initialize loads mount information; Breeding and Mounts are separate investigation points.

## Where to change
Identify protocol, mount data, paddock and IDs. For rules trace simulation and actual action; for display/decoding start with profile and dispatch.

## Diagnosis and invariants
Verify ownership/paddock rejection, non-mutating simulation, cost and creation, reconnect. Test preview/action consistency; separate default and modern protocol.

## Tests to run
BreedingDispatchTests and BreedingRequestTests (Protocol.Game.Tests).

```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~BreedingDispatchTests"
```

Suggested command; not run here.

## Pinned sources
- [Jondo.Unity.Server/Network/BreedingDispatch.cs:11](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/BreedingDispatch.cs#L11)
- [Jondo.Unity.Server/Network/BreedingDispatch.cs:33](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/BreedingDispatch.cs#L33)
- [Jondo.Unity.Server/Handlers/BreedingHandler.cs:66](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/BreedingHandler.cs#L66)
- [Jondo.Unity.Server/Managers/Mounts.cs:54](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Mounts.cs#L54)
- [Jondo.Unity.Server/Managers/Breeding.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Managers/Breeding.cs#L1)
- [Jondo.Unity.Server.Tests/BreedingDispatchTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/BreedingDispatchTests.cs#L1)
- [Jondo.Unity.Protocol.Game.Tests/BreedingRequestTests.cs:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Tests/BreedingRequestTests.cs#L1)
