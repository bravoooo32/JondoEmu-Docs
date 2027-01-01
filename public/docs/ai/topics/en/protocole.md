# Protocol and compatibility

Understand protobuf profiles and differences between client versions.

Commit: 41ae9815d52d44d9ccd346810010acb5da96aea5
Status: incomplet

## Profiles
Connection and Game have stable types and Wire projects for version-specific schemas. Mappings provide conversions; connection-protocol and game-protocol document these choices and regeneration.
The default Game profile is 3.6.10.10 and default Connection profile is 3.6.10.11, according to protocol-targets.md.

## Selecting a profile
```bash
dotnet build Jondo.Unity.Server -p:JondoProtocolTarget=3.8.1.2
```
This is the upstream example for the beta profile. Verify the supported targets before building another version.

## Captures
Message identifiers may change across patches. Do not copy historic opcodes between versions. Keep provenance, profile and evidence; docs/opcodes.md and docs/protocol_fields.json are present. Individual messages are not exhaustively documented here.

## Pinned sources
- [docs/connection-protocol.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/connection-protocol.md#L1)
- [docs/game-protocol.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/game-protocol.md#L1)
- [docs/protocol-targets.md:21](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/protocol-targets.md#L21)
- [docs/README.md:1](https://github.com/Keka-Bron/JondoEmu/blob/41ae9815d52d44d9ccd346810010acb5da96aea5/docs/README.md#L1)
