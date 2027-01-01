# Action unresponsive or works only on one version

An interaction fails or gets no response on 3.6 or 3.8 while working on another profile.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Evidence to collect
- Full client version and compiled GameCodec.JondoVersion, commit, stable message if known, alias, UID, phase, rejection reason and reproducible action. Strip secrets and user content.
- Determine whether request decodes, dispatches, mutates state appropriately and returns a readable message.
## Diagnostic tree — check in this order
1. Check docs/protocol-targets.md and GameCodec.JondoVersion: default game 3.6.10.10, default connection 3.6.10.11; 3.8 profiles select their own schemas at build time. Do not mix aliases.
2. If rejected before dispatch, trace GameNodeProxy and RequestDiagnostics.Describe/Record: search packet.rejected, profile, alias, UID, reason. missing_mapping and missing_handler are different layers; consult version-specific mappings.
3. If mapped and handler called, inspect GameEntryDispatch.IsAllowed, gameplay behavior, post-action state and outbound writer/codec. Do not disable an interaction or authorization just to avoid a failing profile.
## Validation and invariants
- Repeat equivalent action for each target, verify stable type, fields and UID/event; run target-specific codec tests and client reproduction.
- Do not claim 3.8 validation based on the 311 V3 tests, which ran on the default profile.
## Documented precedent
RequestDiagnosticsTests covers unknown requests, alias, profile and signed UID, and checks that user content is not logged.
## AI retrieval tools
```bash
python impact.py RequestDiagnostics --depth 2
python impact.py GameNodeProxy --depth 2
python impact.py GameCodec --depth 2
python impact.py GameEntryDispatch --depth 2
```
## Candidate tests, not run here
- `RequestDiagnosticsTests` — `Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs:30`
- `RequestDiagnosticsTests` — `Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs:87`
- `CodecTests` — `Jondo.Unity.Protocol.Game.Tests/CodecTests.cs:79`
```bash
dotnet test Jondo.Unity.Server.Tests -c Release --filter "FullyQualifiedName~RequestDiagnosticsTests"
dotnet test Jondo.Unity.Protocol.Game.Tests -c Release --filter "FullyQualifiedName~CodecTests"
```
## Related guides
- [Debug a network request](debug-protocol.md)
- [Protocol mappings by version](protocol-maps.md)
- [Coverage and executed tests](validation-v3.md)

## Pinned sources
- [docs/protocol-targets.md:24](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/protocol-targets.md#L24)
- [Jondo.Unity.Protocol.Game.Wire/GameCodec.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/GameCodec.cs#L19)
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:444](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L444)
- [Jondo.Unity.Server/Network/RequestDiagnostics.cs:13](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L13)
- [Jondo.Unity.Server/Network/RequestDiagnostics.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L32)
- [Jondo.Unity.Server/Handlers/FightHandler.cs:2161](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L2161)
- [Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs:30](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs#L30)
- [Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs:87](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs#L87)
- [Jondo.Unity.Protocol.Game.Tests/CodecTests.cs:79](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Tests/CodecTests.cs#L79)
