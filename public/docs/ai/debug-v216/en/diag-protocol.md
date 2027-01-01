# Action unresponsive or works only on one version

**diag-protocol · V216 · 41ae9815** — static documentation; default / Debug / Linux.

## Purpose
An interaction fails or gets no response on 3.6 or 3.8 while working on another profile.

## Collect
- Full client version and compiled GameCodec.JondoVersion, commit, stable message if known, alias, UID, phase, rejection reason and reproducible action. Strip secrets and user content.
- Determine whether request decodes, dispatches, mutates state appropriately and returns a readable message.

## Diagnostic / execution path
1. Check docs/protocol-targets.md and GameCodec.JondoVersion: default game 3.6.10.10, default connection 3.6.10.11; 3.8 profiles select their own schemas at build time. Do not mix aliases.
2. If rejected before dispatch, trace GameNodeProxy and RequestDiagnostics.Describe/Record: search packet.rejected, profile, alias, UID, reason. missing_mapping and missing_handler are different layers; consult version-specific mappings.
3. If mapped and handler called, inspect GameEntryDispatch.IsAllowed, gameplay behavior, post-action state and outbound writer/codec. Do not disable an interaction or authorization just to avoid a failing profile.

## Source evidence
- [docs/protocol-targets.md:24](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/protocol-targets.md#L24) — 3.6.10.10
- [Jondo.Unity.Protocol.Game.Wire/GameCodec.cs:19](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Wire/GameCodec.cs#L19) — 3.6.10.10
- [Jondo.Unity.Server/Network/GameNodeProxy.cs:444](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/GameNodeProxy.cs#L444) — RequestDiagnostics.Describe
- [Jondo.Unity.Server/Network/RequestDiagnostics.cs:13](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L13) — Describe
- [Jondo.Unity.Server/Network/RequestDiagnostics.cs:32](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Network/RequestDiagnostics.cs#L32) — Record
- [Jondo.Unity.Server/Handlers/FightHandler.cs:2161](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server/Handlers/FightHandler.cs#L2161) — GameEntryDispatch.IsAllowed

## Data and persistence
—


## Candidate tests (not executed)
- [Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs:30](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs#L30) — Unmapped_requests
- [Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs:87](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Server.Tests/RequestDiagnosticsTests.cs#L87) — Typed_request_metadata
- [Jondo.Unity.Protocol.Game.Tests/CodecTests.cs:79](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/Jondo.Unity.Protocol.Game.Tests/CodecTests.cs#L79) — Bad_frames_unknown

## Limits / invariants
- Repeat equivalent action for each target, verify stable type, fields and UID/event; run target-specific codec tests and client reproduction.
- Do not claim 3.8 validation based on the 311 V3 tests, which ran on the default profile.
RequestDiagnosticsTests covers unknown requests, alias, profile and signed UID, and checks that user content is not logged.

## V215 graph: calls, callers and impacts
[V215 graph: calls, callers and impacts](../graph/diag-protocol.md) · [JSON](../graph/diag-protocol.json). 5 selected roots, 5/6 evidence positions mapped to a containing declaration. No runtime tests.

[Existing detailed guide](https://bravoooo32.github.io/JondoEmu-Docs/docs/ai/topics/en/diag-protocol.md) · [GitHub fallback](https://github.com/bravoooo32/JondoEmu-Docs/blob/main/public/docs/ai/topics/en/diag-protocol.md).

## Verification contract
Do not infer the bug cause from a reference. Open the pinned source, verify conditions and data, then propose a minimal fix and a focused test. Never claim a build or test ran without results.
